import { getPayload } from 'payload'

import config from '@payload-config'

import { Navbar } from '../components/navbar'
import { getHeader, getFooter } from '../server/api'
import { Footer } from '../components/footer'
import { CartSheet } from '@/modules/shop/components/cart-sheet'

export const MainLayout = async ({
	children,
}: {
	children: React.ReactNode
}) => {
	const payload = await getPayload({ config })
	const header = await getHeader({ payload })
	const footer = await getFooter({ payload })

	return (
		<>
			<Navbar header={header} />
			<main>{children}</main>
			<Footer footer={footer} />
			<CartSheet />
		</>
	)
}
