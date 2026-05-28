import type { CollectionConfig } from 'payload'

export const Categories: CollectionConfig = {
	slug: 'categories',
	labels: {
		singular: 'Категория',
		plural: 'Категории',
	},
	admin: {
		useAsTitle: 'title',
		group: 'Content',
		defaultColumns: ['title', 'slug', 'order', 'updatedAt'],
	},
	fields: [
		{
			name: 'title',
			label: 'Название',
			type: 'text',
			required: true,
		},
		{
			name: 'slug',
			label: 'URL',
			type: 'text',
			required: true,
			unique: true,
			index: true,
			admin: {
				description: 'Например: living-rooms',
			},
		},
		{
			name: 'order',
			label: 'Порядок сортировки',
			type: 'number',
			defaultValue: 0,
			admin: {
				position: 'sidebar',
			},
		},
	],
}
