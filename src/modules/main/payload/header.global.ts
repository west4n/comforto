import type { GlobalConfig } from 'payload'

export const Header: GlobalConfig = {
	slug: 'header',
	label: 'Шапка сайта',
	admin: {
		group: 'Settings',
	},
	fields: [
		{
			name: 'logoImage',
			label: 'Логотип',
			type: 'upload',
			relationTo: 'media',
			required: true,
		},
		{
			name: 'navItems',
			label: 'Пункты меню',
			type: 'array',
			minRows: 1,
			labels: {
				singular: 'Пункт меню',
				plural: 'Пункты меню',
			},
			fields: [
				{
					name: 'label',
					label: 'Название',
					type: 'text',
					required: true,
				},
				{
					name: 'href',
					label: 'Ссылка',
					type: 'text',
					required: true,
				},
			],
		},
		{
			name: 'contactButton',
			label: 'Кнопка контактов',
			type: 'group',
			fields: [
				{
					name: 'label',
					label: 'Текст кнопки',
					type: 'text',
					required: true,
					defaultValue: 'Контакты',
				},
				{
					name: 'action',
					label: 'Действие',
					type: 'select',
					required: true,
					defaultValue: 'openContactModal',
					options: [
						{
							label: 'Открыть модальное окно',
							value: 'openContactModal',
						},
					],
				},
			],
		},
	],
}
