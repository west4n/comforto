import type { Media, WhyChooseUsBlock } from '@/payload-types'
import Image from 'next/image'

import { WhyChooseUsSlider } from './slider'

export const WhyChooseUs = ({
	heading,
	description,
	items,
	slides,
}: WhyChooseUsBlock) => {
	const renderHeading = (heading: string, accentWord?: string | null) => {
		if (!accentWord || !heading.includes(accentWord)) {
			return heading
		}

		const [before, after] = heading.split(accentWord)

		return (
			<>
				{before}
				<span className='text-[#8D7963]'>{accentWord}</span>
				{after}
			</>
		)
	}

	return (
		<section className='mx-auto w-[calc(100%-24px)] max-w-[1400px] rounded-[18px] bg-white px-4 py-10 shadow-sm sm:w-[calc(100%-32px)] sm:px-6 sm:py-12 md:px-10 lg:py-16 xl:px-20 xl:py-20'>
			<div className='grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(360px,500px)] xl:items-center xl:gap-14'>
				<div className='mx-auto max-w-[720px] text-center xl:mx-0 xl:max-w-none xl:text-left'>
					<h2 className='text-balance text-[clamp(2rem,5.8vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.05px] text-foreground-heading'>
						{renderHeading(heading, 'выбирают')}
					</h2>

					<p className='mx-auto mt-4 max-w-[560px] text-sm leading-[21px] text-foreground xl:mx-0 xl:max-w-[455px]'>
						{description}
					</p>

					{Boolean(items?.length) && (
						<div className='mt-9 grid gap-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 md:mt-11 xl:gap-x-12'>
							{items?.map(item => {
								const icon =
									typeof item.icon === 'object' ? (item.icon as Media) : null

								return (
									<div
										key={item.id || item.title}
										className='flex flex-col items-center text-center xl:items-start xl:text-left'
									>
										{icon?.url && (
											<Image
												src={icon.url}
												alt={icon.alt}
												width={46}
												height={33}
												className='mb-3 h-auto object-contain'
											/>
										)}

										<h3 className='text-base font-bold leading-[30px] text-foreground-heading'>
											{item.title}
										</h3>

										<p className='mt-1.5 max-w-[280px] text-sm leading-[21px] text-foreground sm:max-w-[243px]'>
											{item.description}
										</p>
									</div>
								)
							})}
						</div>
					)}
				</div>

				<div className='relative mx-auto w-full max-w-[420px] sm:max-w-[480px] xl:mx-0 xl:max-w-none'>
					<div className='absolute -left-16 -top-10 hidden h-[200px] w-[230px] bg-[radial-gradient(circle,#CEB8A0_2px,transparent_2px)] bg-size-[25px_25px] xl:block' />

					<WhyChooseUsSlider slides={slides || []} />
				</div>
			</div>
		</section>
	)
}
