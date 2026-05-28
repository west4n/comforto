import type { CollectionConfig, Field } from 'payload'

const checkoutField: Field[] = [
	{
		name: 'customerName',
		type: 'text',
		label: 'Имя клиента',
	},
	{
		name: 'customerPhone',
		type: 'text',
		label: 'Телефон клиента',
	},
	{
		name: 'customerComment',
		type: 'textarea',
		label: 'Комментарий клиента',
	},
]

export const transactionsCollectionOverride = ({
	defaultCollection,
}: {
	defaultCollection: CollectionConfig
}): CollectionConfig => {
	return {
		...defaultCollection,
		fields: [...defaultCollection.fields, ...checkoutField],
	}
}
