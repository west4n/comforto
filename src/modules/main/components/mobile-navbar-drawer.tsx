'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from '@/components/ui/drawer'
import type { Header, Media } from '@/payload-types'

interface MobileNavbarDrawerProps {
	logo: Media | null
	navItems: Header['navItems']
	contactButton: Header['contactButton']
}

export const MobileNavbarDrawer = ({
	logo,
	navItems,
	contactButton,
}: MobileNavbarDrawerProps) => {
	return (
		<Drawer>
			<DrawerTrigger asChild>
				<Button
					type='button'
					variant='ghost'
					size='icon'
					className='size-10 rounded-full border border-[#EADBCC] bg-white/50 text-foreground-heading hover:bg-white/80'
					aria-label='Открыть меню'
				>
					<Menu className='size-5' />
				</Button>
			</DrawerTrigger>

			<DrawerContent className='z-70 border-white/40 bg-background px-5 pb-6 text-foreground shadow-[0_-18px_60px_rgba(50,42,39,0.16)] data-[vaul-drawer-direction=bottom]:rounded-t-[32px]'>
				<DrawerHeader className='px-0 pb-3 pt-5 text-left'>
					<div className='flex items-center justify-between'>
						{logo?.url && (
							<Image
								src={logo.url}
								alt={logo.alt}
								width={logo.width ?? 128}
								height={logo.height ?? 25}
								className='h-auto max-w-[148px]'
							/>
						)}

						<DrawerClose asChild>
							<Button
								type='button'
								variant='ghost'
								size='icon'
								className='size-10 rounded-full border border-[#EADBCC] bg-white/50 text-foreground-heading hover:bg-white/80'
								aria-label='Закрыть меню'
							>
								<X className='size-5' />
							</Button>
						</DrawerClose>
					</div>

					<DrawerTitle className='sr-only'>Мобильное меню</DrawerTitle>
					<DrawerDescription className='sr-only'>
						Навигация по основным разделам сайта
					</DrawerDescription>
				</DrawerHeader>

				{Boolean(navItems?.length) && (
					<nav aria-label='Мобильная навигация'>
						<ul className='space-y-2 py-3'>
							{navItems?.map(item => (
								<li key={item.id ?? item.href}>
									<DrawerClose asChild>
										<Link
											href={item.href}
											className='flex rounded-2xl border border-white/55 bg-white/45 px-4 py-3.5 text-[18px] font-semibold leading-none text-foreground-heading transition-colors hover:bg-white/75'
										>
											{item.label}
										</Link>
									</DrawerClose>
								</li>
							))}
						</ul>
					</nav>
				)}

				<Button type='button' className='mt-3 w-full'>
					{contactButton.label}
				</Button>
			</DrawerContent>
		</Drawer>
	)
}
