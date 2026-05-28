import type { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
	slug: 'footer',
	label: 'Футер сайта',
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
			name: 'description',
			label: 'Описание под логотипом',
			type: 'text',
			required: true,
		},
		{
			name: 'menuItems',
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
			name: 'documentLinks',
			label: 'Документы',
			type: 'array',
			labels: {
				singular: 'Документ',
				plural: 'Документы',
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
			name: 'contacts',
			label: 'Контакты',
			type: 'group',
			fields: [
				{
					name: 'address',
					label: 'Адрес',
					type: 'text',
					required: true,
				},
				{
					name: 'phone',
					label: 'Телефон',
					type: 'text',
					required: true,
				},
				{
					name: 'email',
					label: 'Email',
					type: 'text',
					required: true,
				},
			],
		},
		{
			name: 'socialLinks',
			label: 'Социальные ссылки',
			type: 'array',
			labels: {
				singular: 'Социальная ссылка',
				plural: 'Социальные ссылки',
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
			name: 'copyright',
			label: 'Копирайт',
			type: 'text',
			required: true,
		},
	],
}
