import type { CollectionOverride } from '@payloadcms/plugin-ecommerce/types'

export const productsCollectionOverride: CollectionOverride = ({
	defaultCollection,
}) => {
	return {
		...defaultCollection,
		labels: {
			singular: 'Товар',
			plural: 'Товары',
		},
		admin: {
			...defaultCollection.admin,
			useAsTitle: 'title',
			defaultColumns: [
				'title',
				'category',
				'priceInRUB',
				'isNew',
				'isPopular',
				'updatedAt',
			],
			group: 'Shop',
		},
		fields: [
			{
				name: 'title',
				label: 'Название товара',
				type: 'text',
				required: true,
			},
			{
				name: 'slug',
				label: 'URL товара',
				type: 'text',
				required: true,
				unique: true,
				index: true,
				admin: {
					position: 'sidebar',
					description: 'Например: product-name',
				},
			},
			{
				name: 'image',
				label: 'Изображение товара',
				type: 'upload',
				relationTo: 'media',
				required: true,
			},
			{
				name: 'shortDescription',
				label: 'Краткое описание',
				type: 'textarea',
				required: true,
			},
			{
				name: 'description',
				label: 'Полное описание',
				type: 'textarea',
				required: true,
			},
			{
				name: 'gallery',
				label: 'Галерея товара',
				type: 'array',
				fields: [
					{
						name: 'image',
						label: 'Изображение',
						type: 'upload',
						relationTo: 'media',
						required: true,
					},
				],
			},
			{
				name: 'rating',
				label: 'Рейтинг товара',
				type: 'number',
				min: 0,
				max: 5,
				defaultValue: 5,
			},
			{
				name: 'reviewsCount',
				label: 'Количество отзывов',
				type: 'number',
				min: 0,
				defaultValue: 0,
			},
			{
				name: 'category',
				label: 'Категория',
				type: 'relationship',
				relationTo: 'categories',
				required: true,
				index: true,
				admin: {
					position: 'sidebar',
				},
			},
			{
				name: 'isNew',
				label: 'Новинка',
				type: 'checkbox',
				defaultValue: false,
				admin: {
					position: 'sidebar',
				},
			},
			{
				name: 'isPopular',
				label: 'Популярный товар',
				type: 'checkbox',
				defaultValue: false,
				admin: {
					position: 'sidebar',
				},
			},
			...defaultCollection.fields,
		],
	}
}
