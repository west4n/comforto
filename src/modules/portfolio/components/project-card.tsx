import Link from 'next/link'
import Image from 'next/image'

import type { Media, PortfolioProject } from '@/payload-types'

import { cn } from '@/lib/utils'

type Props = {
	project: PortfolioProject
	className?: string
	imageSizes: string
}

export const PortfolioProjectCard = ({
	project,
	className,
	imageSizes,
}: Props) => {
	const image =
		typeof project.coverImage === 'object'
			? (project.coverImage as Media)
			: null

	return (
		<Link
			href={`/portfolio/${project.slug}`}
			className={cn(
				'group relative overflow-hidden rounded-[18px] bg-[#EEE9DF]',
				className,
			)}
		>
			{image?.url && (
				<Image
					src={image.url}
					alt={image.alt}
					fill
					className='object-cover transition duration-500 group-hover:scale-105'
					sizes={imageSizes}
				/>
			)}

			<div className='absolute inset-0 bg-[#403934]/0 transition duration-500 group-hover:bg-[#403934]/80' />

			<div className='absolute inset-x-0 bottom-0 translate-y-4 p-5 text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100'>
				{project.area && (
					<p className='text-[16px] leading-[30px]'>
						<span className='font-bold'>Площадь:</span> {project.area}
					</p>
				)}

				<h3 className='mt-1 text-[22px] font-extrabold leading-[30px]'>
					{project.title}
				</h3>

				{project.shortDescription && (
					<p className='mt-1 text-sm leading-[20px] text-white'>
						{project.shortDescription}
					</p>
				)}
			</div>
		</Link>
	)
}
