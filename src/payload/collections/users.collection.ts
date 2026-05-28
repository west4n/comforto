import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
	slug: 'users',
	admin: {
		useAsTitle: 'email',
	},
	auth: true,
	fields: [
		{
			name: 'roles',
			label: 'Роли',
			type: 'select',
			hasMany: true,
			required: true,
			defaultValue: ['customer'],
			saveToJWT: true,
			options: [
				{
					label: 'Администратор',
					value: 'admin',
				},
				{
					label: 'Покупатель',
					value: 'customer',
				},
			],
		},
	],
}
