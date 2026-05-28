'use client'

import Image from 'next/image'
import type { Media, WhyChooseUsBlock } from '@/payload-types'

import {
	Carousel,
	CarouselApi,
	CarouselContent,
	CarouselItem,
} from '@/components/ui/carousel'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type Props = {
	slides: NonNullable<WhyChooseUsBlock['slides']>
}

export const WhyChooseUsSlider = ({ slides }: Props) => {
	const [api, setApi] = useState<CarouselApi>()
	const [current, setCurrent] = useState(0)

	useEffect(() => {
		if (!api) return

		const onSelect = () => {
			setCurrent(api.selectedScrollSnap())
		}

		onSelect()
		api.on('select', onSelect)
		api.on('reInit', onSelect)

		return () => {
			api.off('select', onSelect)
			api.off('reInit', onSelect)
		}
	}, [api])

	return (
		<Carousel opts={{ loop: true }} setApi={setApi} className='relative'>
			<CarouselContent className='-ml-5'>
				{slides.map(slide => {
					const image =
						typeof slide.image === 'object' ? (slide.image as Media) : null

					return (
						<CarouselItem key={slide.id || image?.id} className='pl-5'>
							<div className='relative aspect-10/11 overflow-hidden rounded-[18px] xl:aspect-auto xl:h-[550px]'>
								{image?.url && (
									<Image
										src={image.url}
										alt={image.alt}
										fill
										sizes='(min-width: 1280px) 500px, calc(100vw - 32px)'
										className='object-cover'
									/>
								)}
							</div>
						</CarouselItem>
					)
				})}
			</CarouselContent>

			{slides.length > 1 && (
				<div className='absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2'>
					{slides.map((slide, index) => (
						<button
							type='button'
							aria-label={`Перейти к слайду ${index + 1}`}
							onClick={() => api?.scrollTo(index)}
							key={slide.id || index}
							className={cn(
								'transition-colors',
								index === current
									? 'size-2 rounded-full bg-white'
									: 'size-2 rounded-full bg-white/80',
							)}
						/>
					))}
				</div>
			)}
		</Carousel>
	)
}
