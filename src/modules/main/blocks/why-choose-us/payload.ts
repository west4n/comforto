import type { Block } from 'payload'

export const WhyChooseUsBlock: Block = {
	slug: 'whyChooseUs',
	interfaceName: 'WhyChooseUsBlock',
	labels: {
		singular: 'Почему выбирают нас',
		plural: 'Почему выбирают нас',
	},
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
			name: 'items',
			label: 'Элементы',
			type: 'array',
			minRows: 1,
			maxRows: 4,
			labels: {
				singular: 'Преимущество',
				plural: 'Преимущества',
			},
			fields: [
				{
					name: 'icon',
					label: 'Иконка',
					type: 'upload',
					relationTo: 'media',
					required: true,
				},
				{
					name: 'title',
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
			],
		},
		{
			name: 'slides',
			label: 'Слайды',
			type: 'array',
			minRows: 1,
			labels: {
				singular: 'Слайд',
				plural: 'Слайды',
			},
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
