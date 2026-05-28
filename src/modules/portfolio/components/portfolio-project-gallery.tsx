'use client'

import Image from 'next/image'
import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen'
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'

import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/thumbnails.css'

import type { Media } from '@/payload-types'

type Props = {
	images: Media[]
}

export const PortfolioProjectGallery = ({ images }: Props) => {
	const [index, setIndex] = useState(-1)

	if (!images.length) return null

	const slides = images
		.filter(image => Boolean(image.url))
		.map(image => ({
			src: image.url as string,
			alt: image.alt,
			width: image.width ?? undefined,
			height: image.height ?? undefined,
		}))

	return (
		<section className='mt-12.5'>
			<h2 className='text-center text-[42px] leading-[58.5px] tracking-[-0.5px] font-light font-heading text-[#322A27]'>
				Фотографии объекта
			</h2>

			<div className='mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
				{images.map((image, imageIndex) => (
					<button
						key={image.id}
						type='button'
						onClick={() => setIndex(imageIndex)}
						className='relative min-h-[220px] overflow-hidden rounded-[10px] sm:min-h-[250px]'
					>
						{image.url && (
							<Image
								src={image.url}
								alt={image.alt}
								fill
								className='object-cover transition duration-500 hover:scale-105'
								sizes='(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 50vw, 360px'
							/>
						)}
					</button>
				))}
			</div>

			<Lightbox
				open={index >= 0}
				index={index}
				close={() => setIndex(-1)}
				slides={slides}
				plugins={[Fullscreen, Zoom, Thumbnails]}
				styles={{
					container: {
						backgroundColor: 'rgba(31, 27, 24, 0.94)',
					},
				}}
			/>
		</section>
	)
}
