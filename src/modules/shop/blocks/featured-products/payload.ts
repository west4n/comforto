import type { Block } from 'payload'

export const FeaturedProductsBlock: Block = {
	slug: 'featuredProducts',
	interfaceName: 'FeaturedProductsBlock',
	labels: {
		singular: 'Секция товаров',
		plural: 'Секции товаров',
	},
	fields: [
		{
			name: 'heading',
			label: 'Заголовок',
			type: 'text',
			required: true,
			defaultValue: 'Наши новинки и популярные товары',
		},
		{
			name: 'description',
			label: 'Описание',
			type: 'textarea',
			required: true,
		},
		{
			name: 'products',
			label: 'Товары',
			type: 'relationship',
			relationTo: 'products',
			hasMany: true,
			required: true,
			maxRows: 6,
		},
		{
			name: 'button',
			label: 'Кнопка каталога',
			type: 'group',
			fields: [
				{
					name: 'label',
					label: 'Текст кнопки',
					type: 'text',
					required: true,
					defaultValue: 'Весь каталог',
				},
				{
					name: 'href',
					label: 'Ссылка',
					type: 'text',
					required: true,
					defaultValue: '/shop',
				},
			],
		},
	],
}
