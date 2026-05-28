import type { Block } from 'payload'

export const AboutCompanyBlock: Block = {
	slug: 'aboutCompany',
	interfaceName: 'AboutCompanyBlock',
	labels: {
		singular: 'О компании',
		plural: 'О компании',
	},
	fields: [
		{
			name: 'statsLabel',
			label: 'Подпись карточки достижений',
			type: 'text',
			required: true,
		},
		{
			name: 'statsImage',
			label: 'Изображение карточки достижений',
			type: 'upload',
			relationTo: 'media',
			required: true,
		},
		{
			name: 'furnitureCount',
			label: 'Количество единиц мебели',
			type: 'text',
			required: true,
		},
		{
			name: 'yearsOnMarket',
			label: 'Лет на рынке',
			type: 'text',
			required: true,
		},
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
			name: 'image',
			label: 'Изображение',
			type: 'upload',
			relationTo: 'media',
			required: true,
		},
		{
			name: 'cta',
			label: 'CTA-блок',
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
				{
					name: 'description',
					label: 'Описание',
					type: 'textarea',
					required: true,
				},
				{
					name: 'buttonLabel',
					label: 'Текст кнопки',
					type: 'text',
					required: true,
				},
				{
					name: 'action',
					label: 'Действие',
					type: 'select',
					defaultValue: 'openContactModal',
					options: [
						{
							label: 'Открыть модальное окно',
							value: 'openContactModal',
						},
					],
					required: true,
				},
			],
		},
	],
}
