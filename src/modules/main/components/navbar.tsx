'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import type { Header, Media } from '@/payload-types'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { MobileNavbarDrawer } from './mobile-navbar-drawer'
import { cn } from '@/lib/utils'
import { CartTriggerButton } from '@/modules/shop/components/cart-trigger-button'

interface NavbarProps {
	header: Header
}

export const Navbar = ({ header }: NavbarProps) => {
	const [isScrolled, setIsScrolled] = useState(false)
	const logo =
		typeof header.logoImage === 'object' ? (header.logoImage as Media) : null

	useEffect(() => {
		const updateScrolledState = () => {
			setIsScrolled(window.scrollY > 12)
		}

		updateScrolledState()
		window.addEventListener('scroll', updateScrolledState, { passive: true })

		return () => {
			window.removeEventListener('scroll', updateScrolledState)
		}
	}, [])

	return (
		<header
			className={cn(
				'sticky z-50 mx-auto w-[calc(100%-32px)] max-w-[1120px] rounded-full border border-white/40 bg-white/70 shadow-sm backdrop-blur-md transition-[top] duration-300 ease-out max-sm:w-[calc(100%-24px)]',
				isScrolled ? 'top-3 sm:top-4' : 'top-8',
			)}
		>
			<div className='flex items-center justify-between px-10 max-lg:px-6 max-sm:px-4 py-3.5'>
				{logo?.url && (
					<Image
						src={logo.url}
						alt={logo.alt}
						width={logo.width ?? 128}
						height={logo.height ?? 25}
					/>
				)}

				{Boolean(header.navItems?.length) && (
					<nav className='max-md:hidden'>
						<ul className='flex items-center gap-6 font-medium text-sm'>
							{header.navItems?.map(item => {
								return (
									<li key={item.id ?? item.href}>
										<Link href={item.href}>{item.label}</Link>
									</li>
								)
							})}
						</ul>
					</nav>
				)}

				<div className='flex items-center gap-4 max-md:hidden'>
					<Button>{header.contactButton.label}</Button>
					<CartTriggerButton />
				</div>

				<div className='hidden items-center gap-3 max-md:flex'>
					<CartTriggerButton
						className='size-9 hover:bg-transparent'
						badgeSize='compact'
					/>
					<MobileNavbarDrawer
						logo={logo}
						navItems={header.navItems}
						contactButton={header.contactButton}
					/>
				</div>
			</div>
		</header>
	)
}
