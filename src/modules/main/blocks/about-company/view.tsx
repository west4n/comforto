import { Button } from '@/components/ui/button'
import type { AboutCompanyBlock, Media } from '@/payload-types'
import Image from 'next/image'

export const AboutCompany = ({
	statsLabel,
	statsImage,
	furnitureCount,
	yearsOnMarket,
	heading,
	description,
	image,
	cta,
}: AboutCompanyBlock) => {
	const resolvedImage = typeof image === 'object' ? (image as Media) : null
	const resolvedStatsImage =
		typeof statsImage === 'object' ? (statsImage as Media) : null
	const backgroundImage =
		typeof cta.backgroundImage === 'object'
			? (cta.backgroundImage as Media)
			: null

	return (
		<section className='mx-auto mt-12 w-[calc(100%-24px)] max-w-[1120px] space-y-6 sm:mt-17.5 sm:w-[calc(100%-32px)] sm:space-y-8 xl:space-y-16'>
			<div className='grid gap-4 sm:gap-6 xl:grid-cols-[minmax(295px,360px)_1fr] xl:items-stretch'>
				<div className='relative min-h-[260px] overflow-hidden rounded-[18px] bg-card-gradient p-6 sm:min-h-[300px] sm:p-8 md:min-h-[340px]'>
					<p className='max-w-[110px] text-[11px] font-bold uppercase tracking-[-0.05px] text-[#E0D9C7]'>
						{statsLabel}
					</p>

					{resolvedStatsImage?.url && (
						<Image
							src={resolvedStatsImage.url}
							alt={resolvedStatsImage.alt}
							width={106}
							height={106}
							className='absolute right-5 top-5 h-20 w-20 object-contain sm:right-8 sm:top-7 sm:h-[106px] sm:w-[106px]'
						/>
					)}

					<div className='absolute bottom-8 left-6 right-auto grid w-[calc(100%-48px)] max-w-[360px] grid-cols-2 gap-4 sm:bottom-12 sm:left-7.5 sm:w-[360px] sm:gap-8 xl:right-8 xl:w-auto xl:max-w-none'>
						<div>
							<p className='text-[clamp(1.75rem,7vw,2.0625rem)] font-medium leading-none tracking-[-0.05px] text-[#F0EBDE]'>
								{furnitureCount}
							</p>
							<p className='mt-1 text-[11px] font-bold uppercase tracking-[-0.05px] text-[#E0D9C7] sm:text-xs'>
								единиц мебели
							</p>
						</div>

						<div>
							<p className='text-[clamp(1.75rem,7vw,2.0625rem)] font-medium leading-none tracking-[-0.05px] text-[#F0EBDE]'>
								{yearsOnMarket}
							</p>
							<p className='mt-1 text-[11px] font-bold uppercase tracking-[-0.05px] text-[#E0D9C7] sm:text-xs'>
								лет на рынке
							</p>
						</div>
					</div>
				</div>

				<div className='grid overflow-hidden rounded-[18px] bg-[#F1EEE7] xl:grid-cols-[minmax(0,1fr)_360px]'>
					<div className='px-6 py-8 text-center sm:px-8 sm:py-10 md:px-10 xl:px-8 xl:py-8.5 xl:text-left'>
						<h2 className='mx-auto max-w-[620px] text-balance text-[clamp(1.75rem,5vw,2.125rem)] font-bold leading-[1.05] tracking-[-0.05px] text-foreground-heading xl:mx-0 xl:max-w-[340px] xl:text-[30px] xl:leading-[30px]'>
							{heading}
						</h2>

						<p className='mx-auto mt-4 max-w-[580px] whitespace-pre-line text-sm leading-[21px] text-foreground sm:mt-5 xl:mx-0 xl:mt-6 xl:max-w-[320px]'>
							{description}
						</p>
					</div>

					{resolvedImage?.url && (
						<div className='relative min-h-[240px] overflow-hidden rounded-[80px_18px_18px_18px] sm:min-h-[320px] sm:rounded-[120px_28px_28px_28px] md:min-h-[380px] xl:min-h-full xl:rounded-[160px_28px_28px_28px]'>
							<Image
								src={resolvedImage.url}
								alt={resolvedImage.alt}
								fill
								className='object-cover'
								sizes='(max-width: 640px) calc(100vw - 24px), (max-width: 1280px) calc(100vw - 32px), 360px'
							/>
						</div>
					)}
				</div>
			</div>

			<div className='relative overflow-hidden rounded-[18px] px-5 py-10 text-center text-[#fffdf8] sm:px-6 sm:py-12 md:px-12 md:py-14.5'>
				{backgroundImage?.url && (
					<Image
						src={backgroundImage.url}
						alt={backgroundImage.alt}
						fill
						className='object-cover'
						sizes='(max-width: 1152px) calc(100vw - 32px), 1120px'
					/>
				)}
				<div className='absolute inset-0 bg-[#543926]/50 backdrop-blur-[120px]' />
				<div className='relative z-10'>
					<h2 className='mx-auto max-w-[760px] text-balance text-[clamp(1.875rem,6vw,2.125rem)] font-bold leading-[1.05] tracking-[-0.05px]'>
						{cta.heading}
					</h2>
					<p className='mx-auto mt-4 max-w-[572px] text-sm leading-[21px] text-[#FFFDF8] sm:mt-5'>
						{cta.description}
					</p>
					<Button className='mt-7 sm:mt-8' variant='accent'>
						{cta.buttonLabel}
					</Button>
				</div>
			</div>
		</section>
	)
}
