import { CollectionConfig } from 'payload'

import { HeroBlock } from '@/modules/main/blocks/hero'
import { FeaturedProductsBlock } from '@/modules/shop/blocks/featured-products'
import { WhyChooseUsBlock } from '@/modules/main/blocks/why-choose-us'
import { AboutCompanyBlock } from '@/modules/main/blocks/about-company'
import { PortfolioShowcaseBlock } from '@/modules/portfolio/blocks/portfolio-showcase'
import { ShopCatalogBlock } from '@/modules/shop/blocks/shop-catalog'

const getPreviewURL = (slug?: string | null) => {
	const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

	if (!slug || slug === 'main') {
		return baseUrl
	}

	return `${baseUrl}/${slug}`
}

export const Pages: CollectionConfig = {
	slug: 'pages',
	labels: {
		singular: 'Страница',
		plural: 'Страницы',
	},
	admin: {
		useAsTitle: 'title',
		group: 'Content',
		livePreview: {
			url: ({ data }) =>
				getPreviewURL(typeof data?.slug === 'string' ? data?.slug : undefined),
		},
	},
	versions: {
		drafts: true,
	},
	fields: [
		{
			name: 'title',
			label: 'Название страницы',
			type: 'text',
			required: true,
		},
		{
			name: 'slug',
			label: 'URL страницы',
			type: 'text',
			required: true,
			unique: true,
			index: true,
			admin: {
				position: 'sidebar',
				description: 'Например: home, portfolio, shop, about',
			},
		},
		{
			name: 'layout',
			label: 'Секции страницы',
			type: 'blocks',
			blocks: [
				HeroBlock,
				FeaturedProductsBlock,
				WhyChooseUsBlock,
				AboutCompanyBlock,
				PortfolioShowcaseBlock,
				ShopCatalogBlock,
			],
		},
	],
}
