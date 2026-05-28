import { randomUUID } from 'crypto'

import type {
	PaymentAdapter,
	PaymentAdapterClient,
} from '@payloadcms/plugin-ecommerce/types'

type YooKassaAdapterArgs = {
	shopId?: string
	secretKey?: string
	returnPath?: string
}

const YOOKASSA_API_URL = 'https://api.yookassa.ru/v3'

type YooKassaPayment = {
	id: string
	status: 'pending' | 'waiting_for_capture' | 'succeeded' | 'canceled'
	paid: boolean
	amount: {
		value: string
		currency: string
	}
	confirmation?: {
		type?: string
		confirmation_url?: string
	}
}

const createAuthHeader = ({
	shopId,
	secretKey,
}: {
	shopId: string
	secretKey: string
}) => {
	return `Basic ${Buffer.from(`${shopId}:${secretKey}`).toString('base64')}`
}

const yookassaRequest = async <T>({
	body,
	idempotenceKey,
	path,
	secretKey,
	shopId,
}: {
	body?: unknown
	idempotenceKey?: string
	path: string
	secretKey: string
	shopId: string
}) => {
	const response = await fetch(`${YOOKASSA_API_URL}${path}`, {
		body: body ? JSON.stringify(body) : undefined,
		headers: {
			Authorization: createAuthHeader({ shopId, secretKey }),
			'Content-Type': 'application/json',
			...(idempotenceKey ? { 'Idempotence-Key': idempotenceKey } : {}),
		},
		method: body ? 'POST' : 'GET',
	})

	if (!response.ok) {
		const errorText = await response.text()
		throw new Error(`YooKassa API error: ${response.status} - ${errorText}`)
	}

	return (await response.json()) as T
}

const getBaseUrl = () => {
	return process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
}

export const yookassaAdapter = ({
	shopId,
	secretKey,
	returnPath = '/shop/payment-return',
}: YooKassaAdapterArgs): PaymentAdapter => {
	const assertCredentials = () => {
		if (!shopId || !secretKey) {
			throw new Error('YooKassa shop ID and secret key are required.')
		}

		return { shopId, secretKey }
	}

	return {
		name: 'yookassa',
		label: 'ЮКасса',
		group: {
			name: 'yookassa',
			type: 'group',
			admin: {
				condition: data => data?.paymentMethod === 'yookassa',
			},
			fields: [
				{
					name: 'paymentID',
					type: 'text',
					label: 'YooKassa Payment ID',
					required: true,
				},
				{
					name: 'confirmationURL',
					type: 'text',
					label: 'YooKassa Confirmation URL',
				},
				{
					name: 'status',
					type: 'text',
					label: 'YooKassa Status',
				},
			],
		},
		initiatePayment: async ({ data, req, transactionsSlug }) => {
			const credentials = assertCredentials()

			const { cart, customerEmail } = data
			const amount = cart.subtotal

			const checkoutData = req.data as {
				customerName?: unknown
				customerPhone?: unknown
				customerComment?: unknown
			}

			const customerName =
				typeof checkoutData.customerName === 'string'
					? checkoutData.customerName
					: undefined
			const customerPhone =
				typeof checkoutData.customerPhone === 'string'
					? checkoutData.customerPhone
					: undefined
			const customerComment =
				typeof checkoutData.customerComment === 'string'
					? checkoutData.customerComment
					: undefined

			if (!cart?.items?.length) {
				throw new Error('Cart is empty or not provided.')
			}

			if (!customerEmail || typeof customerEmail !== 'string') {
				throw new Error(
					'A valid customer email is required to make a purchase.',
				)
			}

			if (!amount || typeof amount !== 'number' || amount <= 0) {
				throw new Error('A valid amount is required to initiate a payment.')
			}

			const payment = await yookassaRequest<YooKassaPayment>({
				shopId: credentials.shopId,
				secretKey: credentials.secretKey,
				path: '/payments',
				idempotenceKey: randomUUID(),
				body: {
					amount: {
						value: amount.toFixed(2),
						currency: data.currency,
					},
					capture: true,
					confirmation: {
						type: 'redirect',
						return_url: `${getBaseUrl()}${returnPath}`,
					},
					description: `Заказ Comforto, корзина #${cart.id}`,
					metadata: {
						cartID: String(cart.id),
					},
				},
			})

			const confirmationURL = payment.confirmation?.confirmation_url

			if (!confirmationURL) {
				throw new Error('YooKassa did not return a confirmation URL.')
			}

			const flattenedCart = cart.items.map(item => {
				const productID =
					typeof item.product === 'object' ? item.product.id : item.product

				const variantID = item.variant
					? typeof item.variant === 'object'
						? item.variant.id
						: item.variant
					: undefined

				return {
					product: productID,
					quantity: item.quantity,
					...(variantID ? { variant: variantID } : {}),
				}
			})

			await req.payload.create({
				collection: transactionsSlug as 'transactions',
				data: {
					...(req.user ? { customer: req.user.id } : { customerEmail }),
					customerName,
					customerPhone,
					customerComment,
					amount,
					cart: cart.id,
					currency: data.currency as 'RUB',
					items: flattenedCart,
					paymentMethod: 'yookassa',
					status: 'pending',
					yookassa: {
						paymentID: payment.id,
						confirmationURL,
						status: payment.status,
					},
				},
				req,
			})

			return {
				message: 'Payment initiated successfully',
				paymentID: payment.id,
				confirmationURL,
			}
		},
		confirmOrder: async ({
			cartsSlug = 'carts',
			data,
			ordersSlug = 'orders',
			req,
			transactionsSlug = 'transactions',
		}) => {
			const credentials = assertCredentials()

			const paymentID = data.paymentID
			const customerEmail = data.customerEmail
			const customerName =
				typeof data.customerName === 'string' ? data.customerName : undefined
			const customerPhone =
				typeof data.customerPhone === 'string' ? data.customerPhone : undefined
			const customerComment =
				typeof data.customerComment === 'string'
					? data.customerComment
					: undefined

			if (!paymentID || typeof paymentID !== 'string') {
				throw new Error('Payment ID is required.')
			}

			const transactions = await req.payload.find({
				collection: transactionsSlug as 'transactions',
				limit: 1,
				req,
				where: {
					'yookassa.paymentID': {
						equals: paymentID,
					},
				},
			})

			const transaction = transactions.docs[0]

			if (!transaction) {
				throw new Error(
					'No transaction found for the provided YooKassa payment ID.',
				)
			}

			const payment = await yookassaRequest<YooKassaPayment>({
				shopId: credentials.shopId,
				secretKey: credentials.secretKey,
				path: `/payments/${paymentID}`,
			})

			if (payment.status !== 'succeeded' || !payment.paid) {
				throw new Error(
					`YooKassa payment is not completed. Status: ${payment.status}`,
				)
			}

			const cartID =
				typeof transaction.cart === 'object'
					? transaction.cart?.id
					: transaction.cart

			if (!cartID) {
				throw new Error('Cart ID not found in the transaction.')
			}

			const order = await req.payload.create({
				collection: ordersSlug as 'orders',
				data: {
					amount: transaction.amount,
					currency: transaction.currency,
					...(req.user ? { customer: req.user.id } : { customerEmail }),
					customerName: transaction.customerName ?? customerName,
					customerPhone: transaction.customerPhone ?? customerPhone,
					customerComment: transaction.customerComment ?? customerComment,
					items: transaction.items,
					status: 'processing',
					transactions: [transaction.id],
				},
				req,
			})

			await req.payload.update({
				id: cartID,
				collection: cartsSlug as 'carts',
				data: {
					purchasedAt: new Date().toISOString(),
				},
				req,
			})

			await req.payload.update({
				id: transaction.id,
				collection: transactionsSlug as 'transactions',
				data: {
					order: order.id,
					status: 'succeeded',
					yookassa: {
						...(transaction.yookassa ?? {}),
						status: payment.status,
					},
				},
				req,
			})

			return {
				message: 'Order confirmed successfully',
				orderID: order.id,
				transactionID: transaction.id,
			}
		},
	}
}

export const yookassaAdapterClient = (): PaymentAdapterClient => ({
	name: 'yookassa',
	label: 'ЮКасса',
	initiatePayment: true,
	confirmOrder: true,
})
