import { Button } from '@/components/ui/button'
import { HeroBlock, Media } from '@/payload-types'
import Image from 'next/image'

export const Hero = ({
	heading,
	description,
	backgroundImage,
	button,
}: HeroBlock) => {
	const image =
		typeof backgroundImage === 'object' ? (backgroundImage as Media) : null
	return (
		<section className='relative mx-auto min-h-[520px] w-[calc(100%-24px)] max-w-[1400px] overflow-hidden rounded-[24px] sm:w-[calc(100%-32px)] md:min-h-[580px] md:rounded-[32px] lg:min-h-[620px]'>
			{image?.url && (
				<Image
					src={image.url}
					alt={image.alt}
					fill
					className='object-cover'
					priority
					quality={95}
					sizes='(max-width: 640px) calc(100vw - 24px), (max-width: 1432px) calc(100vw - 32px), 1400px'
				/>
			)}

			<div className='absolute inset-0 bg-black/15' />

			<div className='relative z-10 mx-auto flex min-h-[520px] w-full max-w-[1120px] flex-col justify-end gap-6 px-6 py-10 sm:px-8 md:min-h-[580px] md:py-12 lg:min-h-[620px] lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:px-10 lg:pb-20 xl:px-0 xl:pb-23'>
				<h1 className='w-full max-w-[652px] font-heading text-[38px] leading-[43px] tracking-[-0.05px] font-light text-[#FFFDF8] sm:text-[44px] sm:leading-[50px] lg:text-[52px] lg:leading-[58.5px]'>
					{heading}
				</h1>

				<div className='w-full max-w-[423px] space-y-4 lg:shrink-0'>
					{description && (
						<p className='text-[17px] leading-[25px] text-[#FDF4EC]'>
							{description}
						</p>
					)}

					{button && <Button variant='accent'>{button.label}</Button>}
				</div>
			</div>
		</section>
	)
}
