import type { Page } from '@/payload-types'

import { Hero } from '@/modules/main/blocks/hero'
import { FeaturedProducts } from '@/modules/shop/blocks/featured-products'
import { WhyChooseUs } from '@/modules/main/blocks/why-choose-us'
import { AboutCompany } from '@/modules/main/blocks/about-company'
import { PortfolioShowcase } from '@/modules/portfolio/blocks/portfolio-showcase'
import { ShopCatalog } from '@/modules/shop/blocks/shop-catalog'

type PageSearchParams = {
	category?: string
	sort?: string
	page?: string
}

type Props = {
	blocks: Page['layout']
	searchParams?: PageSearchParams
}

export const RenderBlocks = ({ blocks, searchParams }: Props) => {
	if (!blocks?.length) return null

	return blocks.map((block, index) => {
		switch (block.blockType) {
			case 'hero':
				return <Hero key={block.id || index} {...block} />

			case 'featuredProducts':
				return <FeaturedProducts key={block.id || index} {...block} />

			case 'whyChooseUs':
				return <WhyChooseUs key={block.id || index} {...block} />

			case 'aboutCompany':
				return <AboutCompany key={block.id || index} {...block} />

			case 'portfolioShowcase':
				return (
					<PortfolioShowcase
						key={block.id || index}
						searchParams={searchParams}
						{...block}
					/>
				)

			case 'shopCatalog':
				return (
					<ShopCatalog
						key={block.id || index}
						searchParams={searchParams}
						{...block}
					/>
				)

			default:
				return null
		}
	})
}
