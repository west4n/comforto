import { Metadata } from 'next'
import localFont from 'next/font/local'
import { NuqsAdapter } from 'nuqs/adapters/next/app'

import { MainLayout } from '@/modules/main/layouts/main-layout'

import './globals.css'
import { ShopEcommerceProvider } from '@/modules/shop/components/ecommerce-provider'

const cleanvertising = localFont({
	src: [
		{
			path: '../../fonts/cleanvertising/cleanvertising-light.woff2',
			weight: '300',
			style: 'normal',
		},
		{
			path: '../../fonts/cleanvertising/cleanvertising-black.woff2',
			weight: '900',
			style: 'normal',
		},
	],
	variable: '--font-cleanvertising',
})

const rawline = localFont({
	src: [
		{
			path: '../../fonts/rawline/rawline-100.woff2',
			weight: '100',
			style: 'normal',
		},
		{
			path: '../../fonts/rawline/rawline-200.woff2',
			weight: '200',
			style: 'normal',
		},
		{
			path: '../../fonts/rawline/rawline-300.woff2',
			weight: '300',
			style: 'normal',
		},
		{
			path: '../../fonts/rawline/rawline-400.woff2',
			weight: '400',
			style: 'normal',
		},
		{
			path: '../../fonts/rawline/rawline-500.woff2',
			weight: '500',
			style: 'normal',
		},
		{
			path: '../../fonts/rawline/rawline-600.woff2',
			weight: '600',
			style: 'normal',
		},
		{
			path: '../../fonts/rawline/rawline-700.woff2',
			weight: '700',
			style: 'normal',
		},
		{
			path: '../../fonts/rawline/rawline-800.woff2',
			weight: '800',
			style: 'normal',
		},
		{
			path: '../../fonts/rawline/rawline-900.woff2',
			weight: '900',
			style: 'normal',
		},
	],
	variable: '--font-rawline',
})

export const metadata: Metadata = {
	description: 'A blank template using Payload in a Next.js app.',
	title: 'Payload Blank Template',
}

export const dynamic = 'force-dynamic'

export default async function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html
			lang='ru'
			className={`${cleanvertising.variable} ${rawline.variable}`}
		>
			<body className='antialiased'>
				<NuqsAdapter>
					<ShopEcommerceProvider>
						<MainLayout>{children}</MainLayout>
					</ShopEcommerceProvider>
				</NuqsAdapter>
			</body>
		</html>
	)
}
