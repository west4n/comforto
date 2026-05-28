import type { CollectionConfig } from 'payload'

export const PortfolioProjects: CollectionConfig = {
	slug: 'portfolioProjects',
	labels: {
		singular: 'Проект портфолио',
		plural: 'Проекты портфолио',
	},
	admin: {
		useAsTitle: 'title',
		group: 'Content',
		defaultColumns: ['title', 'category', 'updatedAt'],
	},
	versions: {
		drafts: true,
	},
	fields: [
		{
			name: 'title',
			label: 'Название проекта',
			type: 'text',
			required: true,
		},
		{
			name: 'slug',
			label: 'URL проекта',
			type: 'text',
			required: true,
			unique: true,
			index: true,
			admin: {
				description: 'Например: svetloe-nastroenie',
			},
		},
		{
			name: 'category',
			label: 'Категория',
			type: 'relationship',
			relationTo: 'categories',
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
			label: 'Описание проекта',
			type: 'textarea',
			required: true,
		},
		{
			name: 'coverImage',
			label: 'Обложка карточки',
			type: 'upload',
			relationTo: 'media',
			required: true,
		},
		{
			name: 'area',
			label: 'Площадь',
			type: 'text',
			admin: {
				description: 'Например: 100 кв.м.',
			},
		},
		{
			name: 'price',
			label: 'Стоимость проекта',
			type: 'text',
			admin: {
				description: 'Например: 100 000 ₽',
			},
		},
		{
			name: 'style',
			label: 'Стиль',
			type: 'text',
			admin: {
				description: 'Например: классический, модерн, хай-тек',
			},
		},
		{
			name: 'duration',
			label: 'Срок выполнения',
			type: 'text',
			admin: {
				description: 'Например: 1 месяц, 2 месяца, 3 месяца',
			},
		},
		{
			name: 'gallery',
			label: 'Галерея',
			type: 'array',
			minRows: 1,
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
	],
}
