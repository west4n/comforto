import 'dotenv/config'

import pg from 'pg'
import { getPayload } from 'payload'

import config from '../payload.config'

const legacyCategories = [
	{ title: 'Ванные', slug: 'bathrooms', order: 10 },
	{ title: 'Гостиные', slug: 'living-rooms', order: 20 },
	{ title: 'Кухни', slug: 'kitchens', order: 30 },
	{ title: 'Прихожие', slug: 'hallways', order: 40 },
	{ title: 'Спальни', slug: 'bedrooms', order: 50 },
] as const

type LegacyCategorySlug = (typeof legacyCategories)[number]['slug']
type CategoryBySlug = Record<LegacyCategorySlug, number>
type PayloadInstance = Awaited<ReturnType<typeof getPayload>>
type LegacyCategorySnapshot = {
	id: number
	category: LegacyCategorySlug
}
type PortfolioShowcaseSnapshot = {
	pageId: number
	categories: LegacyCategorySlug[]
}
type LegacySnapshots = {
	products: LegacyCategorySnapshot[]
	portfolioProjects: LegacyCategorySnapshot[]
	portfolioShowcases: PortfolioShowcaseSnapshot[]
}
type CategoryDoc = {
	id: number
	slug: LegacyCategorySlug
}

const isLegacyCategorySlug = (value: unknown): value is LegacyCategorySlug => {
	return (
		typeof value === 'string' &&
		legacyCategories.some(category => category.slug === value)
	)
}

const createPostgresClient = () => {
	if (!process.env.DATABASE_URL) {
		throw new Error('DATABASE_URL is required to migrate categories')
	}

	return new pg.Client({
		connectionString: process.env.DATABASE_URL,
	})
}

const readLegacyCollectionSnapshot = async ({
	client,
	table,
}: {
	client: pg.Client
	table: 'products' | 'portfolio_projects'
}): Promise<LegacyCategorySnapshot[]> => {
	const categoryColumn = await client.query<{ column_name: string }>(
		`
			select column_name
			from information_schema.columns
			where table_name = $1 and column_name = 'category'
		`,
		[table],
	)

	if (categoryColumn.rowCount === 0) return []

	const result = await client.query<{
		id: number
		category: string | null
	}>(`select id, category::text as category from ${table} where category is not null`)

	return result.rows.reduce<LegacyCategorySnapshot[]>((snapshot, row) => {
		if (!isLegacyCategorySlug(row.category)) return snapshot

		snapshot.push({
			id: row.id,
			category: row.category,
		})

		return snapshot
	}, [])
}

const readLegacyPortfolioShowcaseSnapshot = async ({
	client,
}: {
	client: pg.Client
}): Promise<PortfolioShowcaseSnapshot[]> => {
	const legacyTable = await client.query<{ table_name: string }>(
		`
			select table_name
			from information_schema.tables
			where table_name = 'pages_blocks_portfolio_showcase_categories'
		`,
	)

	if (legacyTable.rowCount === 0) return []

	const result = await client.query<{
		pageId: number
		category: string | null
	}>(`
		select
			block._parent_id as "pageId",
			category.value::text as category
		from pages_blocks_portfolio_showcase block
		join pages_blocks_portfolio_showcase_categories category
			on category._parent_id = block.id
		order by block._parent_id, category._order
	`)

	const snapshotByPageId = new Map<number, LegacyCategorySlug[]>()

	for (const row of result.rows) {
		if (!isLegacyCategorySlug(row.category)) continue

		const categories = snapshotByPageId.get(row.pageId) ?? []
		categories.push(row.category)
		snapshotByPageId.set(row.pageId, categories)
	}

	return Array.from(snapshotByPageId.entries()).map(([pageId, categories]) => ({
		pageId,
		categories,
	}))
}

const readLegacySnapshots = async (): Promise<LegacySnapshots> => {
	const client = createPostgresClient()

	await client.connect()

	try {
		const [products, portfolioProjects, portfolioShowcases] = await Promise.all([
			readLegacyCollectionSnapshot({ client, table: 'products' }),
			readLegacyCollectionSnapshot({ client, table: 'portfolio_projects' }),
			readLegacyPortfolioShowcaseSnapshot({ client }),
		])

		return {
			products,
			portfolioProjects,
			portfolioShowcases,
		}
	} finally {
		await client.end()
	}
}

const ensureCategories = async (payload: PayloadInstance) => {
	const categoryBySlug = {} as CategoryBySlug

	for (const category of legacyCategories) {
		const existing = await payload.find({
			collection: 'categories',
			where: {
				slug: {
					equals: category.slug,
				},
			},
			limit: 1,
		})

		const doc =
			existing.docs[0] ??
			(await payload.create({
				collection: 'categories',
				data: category,
			}))

		categoryBySlug[category.slug] = doc.id
	}

	return categoryBySlug
}

const findCategoryBySlug = (
	categories: CategoryDoc[],
	slug: LegacyCategorySlug,
) => {
	const category = categories.find(item => item.slug === slug)

	if (!category) {
		throw new Error(`Category "${slug}" was not created`)
	}

	return category.id
}

const readCategoryDocs = async (client: pg.Client): Promise<CategoryDoc[]> => {
	const result = await client.query<{
		id: number
		slug: string
	}>('select id, slug from categories')

	return result.rows.reduce<CategoryDoc[]>((categories, row) => {
		if (!isLegacyCategorySlug(row.slug)) return categories

		categories.push({
			id: row.id,
			slug: row.slug,
		})

		return categories
	}, [])
}

const inferPortfolioCategory = ({
	title,
	slug,
}: {
	title: string | null
	slug: string | null
}): LegacyCategorySlug => {
	const searchable = `${title ?? ''} ${slug ?? ''}`.toLowerCase()

	if (searchable.includes('vann') || searchable.includes('ванн')) {
		return 'bathrooms'
	}

	if (searchable.includes('gost') || searchable.includes('гост')) {
		return 'living-rooms'
	}

	return 'living-rooms'
}

const migrateCollectionCategories = async ({
	collection,
	categoryBySlug,
	snapshot,
}: {
	collection: 'products' | 'portfolioProjects'
	categoryBySlug: CategoryBySlug
	snapshot: LegacyCategorySnapshot[]
}) => {
	const client = createPostgresClient()
	const table =
		collection === 'products' ? 'products' : 'portfolio_projects'

	await client.connect()

	try {
		for (const doc of snapshot) {
			await client.query(
				`update ${table} set category_id = $1 where id = $2`,
				[categoryBySlug[doc.category], doc.id],
			)
		}
	} finally {
		await client.end()
	}
}

const repairPartiallyMigratedData = async () => {
	const client = createPostgresClient()

	await client.connect()

	try {
		const categories = await readCategoryDocs(client)
		const livingRoomsId = findCategoryBySlug(categories, 'living-rooms')
		const fallbackPortfolioCategories: LegacyCategorySlug[] = [
			'bathrooms',
			'living-rooms',
			'kitchens',
			'hallways',
			'bedrooms',
		]

		await client.query(
			'update products set category_id = $1 where category_id is null',
			[livingRoomsId],
		)

		const portfolioProjects = await client.query<{
			id: number
			title: string | null
			slug: string | null
		}>(
			'select id, title, slug from portfolio_projects where category_id is null',
		)

		for (const project of portfolioProjects.rows) {
			const categorySlug = inferPortfolioCategory(project)

			await client.query(
				'update portfolio_projects set category_id = $1 where id = $2',
				[findCategoryBySlug(categories, categorySlug), project.id],
			)
		}

		await client.query(
			`
				delete from pages_rels
				where path like 'layout.%.categories%'
					and parent_id in (
						select id from pages where slug = 'portfolio'
					)
			`,
		)

		const portfolioPage = await client.query<{ id: number }>(
			"select id from pages where slug = 'portfolio' limit 1",
		)

		const portfolioPageId = portfolioPage.rows[0]?.id

		if (portfolioPageId) {
			for (const [index, slug] of fallbackPortfolioCategories.entries()) {
				await client.query(
					`
						insert into pages_rels ("order", parent_id, path, categories_id)
						values ($1, $2, $3, $4)
					`,
					[
						index + 1,
						portfolioPageId,
						'layout.0.categories',
						findCategoryBySlug(categories, slug),
					],
				)
			}
		}
	} finally {
		await client.end()
	}
}

const migratePortfolioShowcaseCategories = async ({
	categoryBySlug,
	snapshot,
}: {
	categoryBySlug: CategoryBySlug
	snapshot: PortfolioShowcaseSnapshot[]
}) => {
	const client = createPostgresClient()

	await client.connect()

	try {
		for (const pageSnapshot of snapshot) {
			await client.query(
				`
					delete from pages_rels
					where parent_id = $1 and path = $2
				`,
				[pageSnapshot.pageId, 'layout.0.categories'],
			)

			for (const [index, category] of pageSnapshot.categories.entries()) {
				await client.query(
					`
						insert into pages_rels ("order", parent_id, path, categories_id)
						values ($1, $2, $3, $4)
					`,
					[
						index + 1,
						pageSnapshot.pageId,
						'layout.0.categories',
						categoryBySlug[category],
					],
				)
			}
		}
	} finally {
		await client.end()
	}
}

const migrateCategories = async () => {
	const snapshots = await readLegacySnapshots()
	const payload = await getPayload({ config })
	const categoryBySlug = await ensureCategories(payload)

	await migrateCollectionCategories({
		collection: 'products',
		categoryBySlug,
		snapshot: snapshots.products,
	})

	await migrateCollectionCategories({
		collection: 'portfolioProjects',
		categoryBySlug,
		snapshot: snapshots.portfolioProjects,
	})

	await migratePortfolioShowcaseCategories({
		categoryBySlug,
		snapshot: snapshots.portfolioShowcases,
	})

	await repairPartiallyMigratedData()
}

migrateCategories()
	.then(() => {
		console.log('Categories migration completed')
		process.exit(0)
	})
	.catch(error => {
		console.error(error)
		process.exit(1)
	})
