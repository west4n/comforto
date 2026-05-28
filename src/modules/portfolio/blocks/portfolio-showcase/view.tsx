import Image from 'next/image'
import { getPayload } from 'payload'

import config from '@/payload.config'

import type {
	Category,
	Media,
	PortfolioProject,
	PortfolioShowcaseBlock,
} from '@/payload-types'

import { getPortfolioProjects } from '@/modules/portfolio/server/api/get-portfolio-projects'

import { PortfolioProjectCard } from '@/modules/portfolio/components/project-card'
import { PortfolioPagination } from '@/modules/portfolio/components/portfolio-pagination'
import { PortfolioCategoryTabs } from '@/modules/portfolio/components/portfolio-category-tabs'

import { Button } from '@/components/ui/button'
import { Tabs } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

const resolveProject = (project: number | PortfolioProject) => {
	return typeof project === 'object' ? project : null
}

const resolveCategory = (category: number | Category) => {
	return typeof category === 'object' ? category : null
}

type PageSearchParams = {
	category?: string
	page?: string
}

type PortfolioShowcaseProps = PortfolioShowcaseBlock & {
	searchParams?: PageSearchParams
}

export const PortfolioShowcase = async ({
	hero,
	intro,
	categories,
	projectsPerPage,
	searchParams,
}: PortfolioShowcaseProps) => {
	const heroImage =
		typeof hero.backgroundImage === 'object'
			? (hero.backgroundImage as Media)
			: null

	const featuredProjects = intro.featuredProjects
		.map(resolveProject)
		.filter((project): project is PortfolioProject => Boolean(project))

	const resolvedCategories = categories
		.map(resolveCategory)
		.filter((category): category is Category => Boolean(category))
	const defaultCategory = resolvedCategories[0]?.slug

	const activeCategory = searchParams?.category || defaultCategory
	const currentPage = Number(searchParams?.page || 1)

	const payload = await getPayload({ config })
	const projects = await getPortfolioProjects({
		payload,
		category: activeCategory,
		page: currentPage,
		limit: projectsPerPage,
	})

	return (
		<section className='mx-auto w-[calc(100%-24px)] max-w-[1400px] pb-16 sm:w-[calc(100%-32px)] sm:pb-20'>
			<div className='relative min-h-[300px] overflow-hidden rounded-[24px] sm:min-h-[340px] md:rounded-[32px]'>
				{heroImage?.url && (
					<Image
						src={heroImage.url}
						alt={heroImage.alt}
						fill
						priority
						quality={95}
						className='object-cover'
						sizes='(max-width: 640px) calc(100vw - 24px), (max-width: 1432px) calc(100vw - 32px), 1400px'
					/>
				)}

				<div className='absolute inset-0 bg-black/20' />

				<div className='relative z-10 mx-auto flex min-h-[300px] max-w-[1120px] items-end px-6 py-10 sm:min-h-[340px] sm:px-8 lg:px-0'>
					<h1 className='font-heading text-[42px] font-light leading-none tracking-[-0.05px] text-[#FFFDF8] sm:text-[52px]'>
						{hero.heading}
					</h1>
				</div>
			</div>

			<div className='mx-auto mt-10 grid max-w-[1120px] gap-6 md:mt-12 lg:grid-cols-[260px_1fr_1fr] lg:items-end'>
				<div className='lg:pb-3'>
					<h2 className='text-[27px] font-bold leading-[31px] tracking-[-0.05px] text-foreground-heading'>
						{intro.heading}
					</h2>

					<p className='mt-5 text-sm leading-[21px] text-foreground'>
						{intro.description}
					</p>

					{intro.button?.label && (
						<Button className='mt-7' type='button'>
							{intro.button.label}
						</Button>
					)}
				</div>

				{featuredProjects.slice(0, 2).map(project => (
					<PortfolioProjectCard
						key={project.id}
						project={project}
						className='min-h-[220px] rounded-[14px] sm:min-h-[260px]'
						imageSizes='(max-width: 1024px) calc(100vw - 32px), 410px'
					/>
				))}
			</div>

			{activeCategory && (
				<Tabs
					defaultValue={activeCategory}
					className='mx-auto mt-14 max-w-[1120px] sm:mt-18'
				>
					<PortfolioCategoryTabs
						categories={resolvedCategories}
						activeCategory={activeCategory}
					/>

					<div className='mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6'>
						{projects.docs.map((project, index) => (
							<PortfolioProjectCard
								key={project.id}
								project={project}
								className={cn(
									index < 2
										? 'min-h-[220px] rounded-[14px] sm:min-h-[280px] lg:col-span-3'
										: 'min-h-[260px] sm:min-h-[320px] lg:col-span-2 lg:min-h-[360px]',
								)}
								imageSizes='(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 50vw, 360px'
							/>
						))}
					</div>

					<PortfolioPagination
						activeCategory={activeCategory}
						currentPage={currentPage}
						totalPages={projects.totalPages}
						hasPrevPage={projects.hasPrevPage}
						prevPage={projects.prevPage}
						hasNextPage={projects.hasNextPage}
						nextPage={projects.nextPage}
					/>
				</Tabs>
			)}
		</section>
	)
}
