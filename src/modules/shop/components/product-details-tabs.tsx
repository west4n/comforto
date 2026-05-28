'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

type Props = {
	description?: string | null
	reviewsCount: number
}

export const ProductDetailsTabs = ({ description, reviewsCount }: Props) => {
	return (
		<section className='mt-14 max-w-[1416px]'>
			<Tabs defaultValue='description' className='w-full'>
				<TabsList
					variant='line'
					className='h-auto w-full justify-start gap-8 rounded-none p-0'
				>
					<TabsTrigger
						value='description'
						className='h-auto flex-none rounded-none border-0 border-b-2 border-transparent bg-transparent px-0 pb-3 pt-0 text-[16px] leading-[26px] font-extrabold text-[#1f1f1f]/60 shadow-none after:hidden data-active:border-[#1f1f1f] data-active:bg-transparent data-active:text-[#1f1f1f] data-[state=active]:border-[#1f1f1f] data-[state=active]:bg-transparent data-[state=active]:text-[#1f1f1f] sm:text-[20px]'
					>
						Описание
					</TabsTrigger>

					<TabsTrigger
						value='reviews'
						className='h-auto flex-none rounded-none border-0 border-b-2 border-transparent bg-transparent px-0 pb-3 pt-0 text-[16px] leading-[26px] font-extrabold text-[#1f1f1f]/60 shadow-none after:hidden data-active:border-[#1f1f1f] data-active:bg-transparent data-active:text-[#1f1f1f] data-[state=active]:border-[#1f1f1f] data-[state=active]:bg-transparent data-[state=active]:text-[#1f1f1f] sm:text-[20px]'
					>
						Отзывы ({reviewsCount})
					</TabsTrigger>
				</TabsList>

				<TabsContent value='description' className='mt-10 max-w-[1416px]'>
					<h2 className='text-[22px] leading-[26px] font-extrabold text-[#322A27] sm:text-[24px]'>
						Описание
					</h2>
					<p className='mt-4 max-w-[1120px] text-[16px] leading-[26px] sm:text-[16px]'>
						{description}
					</p>
				</TabsContent>

				<TabsContent value='reviews' className='mt-10'>
					<p className='text-xl text-foreground/70'>Отзывы скоро появятся.</p>
				</TabsContent>
			</Tabs>
		</section>
	)
}
