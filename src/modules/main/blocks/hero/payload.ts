import type { Block } from 'payload'

export const HeroBlock: Block = {
	slug: 'hero',
	interfaceName: 'HeroBlock',
	labels: {
		singular: 'Hero-секция',
		plural: 'Hero-секции',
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
		},
		{
			name: 'backgroundImage',
			label: 'Фоновое изображение',
			type: 'upload',
			required: true,
			relationTo: 'media',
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
