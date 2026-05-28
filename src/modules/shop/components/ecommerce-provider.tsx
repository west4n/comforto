'use client'

import { EcommerceProvider } from '@payloadcms/plugin-ecommerce/client/react'
import { yookassaAdapterClient } from '../payments/yookassa'

export const ShopEcommerceProvider = ({
	children,
}: {
	children: React.ReactNode
}) => {
	return (
		<EcommerceProvider
			currenciesConfig={{
				defaultCurrency: 'RUB',
				supportedCurrencies: [
					{
						code: 'RUB',
						label: 'Российский рубль',
						symbol: '₽',
						decimals: 0,
						symbolDisplay: 'symbol',
					},
				],
			}}
			paymentMethods={[yookassaAdapterClient()]}
			api={{
				apiRoute: '/api',
				cartsFetchQuery: {
					depth: 2,
					populate: {
						products: {
							title: true,
							slug: true,
							image: true,
							priceInRUB: true,
						},
					},
					select: {
						items: true,
						subtotal: true,
					},
				},
			}}
			syncLocalStorage={{
				key: 'comforto-cart',
			}}
		>
			{children}
		</EcommerceProvider>
	)
}
