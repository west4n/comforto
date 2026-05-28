import type { Block } from 'payload'

export const PortfolioShowcaseBlock: Block = {
	slug: 'portfolioShowcase',
	interfaceName: 'PortfolioShowcaseBlock',
	labels: {
		singular: 'Портфолио',
		plural: 'Портфолио',
	},
	fields: [
		{
			name: 'hero',
			label: 'Первый экран',
			type: 'group',
			fields: [
				{
					name: 'heading',
					label: 'Заголовок',
					type: 'text',
					required: true,
				},
				{
					name: 'backgroundImage',
					label: 'Фоновое изображение',
					type: 'upload',
					relationTo: 'media',
					required: true,
				},
			],
		},
		{
			name: 'intro',
			label: 'Лучшие работы',
			type: 'group',
			fields: [
				{
					name: 'heading',
					label: 'Заголовок',
					type: 'text',
					required: true,
				},
				{
					name: 'description',
					label: 'Описание',
					type: 'textarea',
					required: true,
				},
				{
					name: 'button',
					label: 'Кнопка',
					type: 'group',
					fields: [
						{
							name: 'label',
							label: 'Текст кнопки',
							type: 'text',
						},
						{
							name: 'action',
							label: 'Действие',
							type: 'select',
							defaultValue: 'openPortfolioModal',
							options: [
								{
									label: 'Открыть модальное окно',
									value: 'openPortfolioModal',
								},
							],
						},
					],
				},
				{
					name: 'featuredProjects',
					label: 'Лучшие проекты',
					type: 'relationship',
					relationTo: 'portfolioProjects',
					hasMany: true,
					required: true,
					minRows: 2,
					maxRows: 2,
				},
			],
		},
		{
			name: 'categories',
			label: 'Категории портфолио',
			type: 'relationship',
			relationTo: 'categories',
			hasMany: true,
			required: true,
			minRows: 1,
		},
		{
			name: 'projectsPerPage',
			label: 'Проектов на странице',
			type: 'number',
			required: true,
			defaultValue: 8,
			min: 1,
			max: 24,
		},
	],
}
