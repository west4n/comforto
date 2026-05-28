export const YOOKASSA_PAYMENT_ID_STORAGE_KEY = 'comforto-yookassa-payment-id'
export const CHECKOUT_DATA_STORAGE_KEY = 'comforto-checkout-data'

export type CheckoutData = {
	customerEmail: string
	customerName: string
	customerPhone: string
	customerComment: string
}
