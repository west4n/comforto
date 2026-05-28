import { Category, Media, PortfolioProject } from '@/payload-types'
import Image from 'next/image'
import Link from 'next/link'
import { PortfolioProjectGallery } from '@/modules/portfolio/components/portfolio-project-gallery'

type Props = {
	project: PortfolioProject
}

const getImage = (image: number | Media) => {
	return typeof image === 'object' ? image : null
}

const getCategoryTitle = (category: number | Category) =>
	typeof category === 'object' ? category.title : ''

export const PortfolioProjectView = ({ project }: Props) => {
	const coverImage = getImage(project.coverImage)

	const galleryImages =
		project.gallery
			?.map(image => getImage(image.image))
			.filter((image): image is Media => Boolean(image)) ?? []

	return (
		<article className='mx-auto w-[calc(100%-24px)] max-w-[1120px] pb-16 sm:w-[calc(100%-32px)] sm:pb-20'>
			<header className='pt-12 text-center sm:pt-16'>
				<h1 className='font-heading text-[50px] leading-[58.5px] tracking-[-0.05px] font-light text-[#322A27]'>
					<span className='text-[#8D7963]'>
						{getCategoryTitle(project.category)}:
					</span>{' '}
					{project.title}
				</h1>

				{project.description && (
					<p className='mx-auto mt-3 max-w-[740px] text-[15px] leading-[25px] text-foreground'>
						{project.description}
					</p>
				)}
			</header>
			{coverImage?.url && (
				<div className='relative mt-10 min-h-[320px] overflow-hidden rounded-[18px] sm:min-h-[620px]'>
					<Image
						src={coverImage.url}
						alt={coverImage.alt}
						fill
						priority
						quality={95}
						className='object-cover'
						sizes='(max-width: 1152px) calc(100vw - 32px), 1120px'
					/>
				</div>
			)}
			<div className='mx-auto mt-13.5 grid max-w-[1120px] gap-4 rounded-[18px] bg-white shadow-xs p-6 sm:grid-cols-4 sm:p-11'>
				{project.area && (
					<div className='text-center'>
						<Image
							src='/area-icon.svg'
							alt='Общая площадь'
							width={60}
							height={54}
							className='mb-4.5 mx-auto'
						/>
						<p className='font-black text-[10px] text-[#8D7963]'>
							Общая площадь
						</p>
						<p className='text-[22px] tracking-[-0.05px] text-foreground'>
							{project.area}
						</p>
					</div>
				)}
				{project.price && (
					<div className='text-center'>
						<Image
							src='/cost-icon.svg'
							alt='Общая площадь'
							width={59}
							height={55}
							className='mb-4.5 mx-auto'
						/>
						<p className='font-black text-[10px] text-[#8D7963]'>Стоимость</p>
						<p className='text-[22px] tracking-[-0.05px] text-foreground'>
							{project.price}
						</p>
					</div>
				)}
				{project.style && (
					<div className='text-center'>
						<Image
							src='/level-icon.svg'
							alt='Общая площадь'
							width={52}
							height={54}
							className='mb-4.5 mx-auto'
						/>
						<p className='font-black text-[10px] text-[#8D7963]'>
							Уровень проекта
						</p>
						<p className='text-[22px] tracking-[-0.05px] text-foreground'>
							{project.style}
						</p>
					</div>
				)}
				{project.duration && (
					<div className='text-center'>
						<Image
							src='/time-icon.svg'
							alt='Общая площадь'
							width={60}
							height={53}
							className='mb-4.5 mx-auto'
						/>
						<p className='font-black text-[10px] text-[#8D7963]'>
							Срок выполнения
						</p>
						<p className='text-[22px] tracking-[-0.05px] text-foreground'>
							{project.duration}
						</p>
					</div>
				)}
			</div>

			<PortfolioProjectGallery images={galleryImages} />

			<div className='mt-10 flex justify-center'>
				<Link
					href='/portfolio'
					className='rounded-full bg-[#343434] px-6 py-3 text-sm font-medium text-white'
				>
					Вернуться к работам
				</Link>
			</div>
		</article>
	)
}
