import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
	slug: 'media',
	access: {
		read: () => true,
	},

	upload: {
		mimeTypes: ['image/*'],
		imageSizes: [
			{
				name: 'thumbnail',
				width: 400,
				height: 300,
				position: 'centre',
			},
			{
				name: 'card',
				width: 768,
				height: 1024,
				position: 'centre',
			},
			{
				name: 'hero',
				width: 1420,
				height: 600,
				position: 'centre',
			},
		],
		adminThumbnail: 'thumbnail',
		focalPoint: true,
		crop: true,
	},
	fields: [
		{
			name: 'alt',
			label: 'Описание изображения',
			type: 'text',
			required: true,
		},
	],
}
