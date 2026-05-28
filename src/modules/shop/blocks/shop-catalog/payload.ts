import type { Block } from 'payload'

export const ShopCatalogBlock: Block = {
	slug: 'shopCatalog',
	interfaceName: 'ShopCatalogBlock',
	labels: {
		singular: 'Каталог товаров',
		plural: 'Каталоги товаров',
	},
	fields: [
		{
			name: 'heading',
			label: 'Заголовок',
			type: 'text',
			required: true,
		},
		{
			name: 'productsPerPage',
			label: 'Товаров на странице',
			type: 'number',
			required: true,
			defaultValue: 9,
			min: 1,
			max: 24,
		},
	],
}
