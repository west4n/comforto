'use client'

import { Button } from '@/components/ui/button'
import { usePayments } from '@payloadcms/plugin-ecommerce/client/react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
	CHECKOUT_DATA_STORAGE_KEY,
	YOOKASSA_PAYMENT_ID_STORAGE_KEY,
	type CheckoutData,
} from '../lib/checkout-storage'

type Status = 'loading' | 'success' | 'error'

const getStoredCheckoutData = (): Partial<CheckoutData> => {
	const raw = sessionStorage.getItem(CHECKOUT_DATA_STORAGE_KEY)

	if (!raw) {
		return {}
	}

	try {
		return JSON.parse(raw) as Partial<CheckoutData>
	} catch {
		return {}
	}
}

export const PaymentReturnView = () => {
	const { confirmOrder } = usePayments()
	const [status, setStatus] = useState<Status>('loading')
	const [message, setMessage] = useState('Подтверждаем оплату...')

	useEffect(() => {
		const run = async () => {
			const paymentID = sessionStorage.getItem(YOOKASSA_PAYMENT_ID_STORAGE_KEY)

			if (!paymentID) {
				setStatus('error')
				setMessage('Не удалось найти платеж')
				return
			}

			try {
				const checkoutData = getStoredCheckoutData()

				await confirmOrder('yookassa', {
					additionalData: {
						paymentID,
						customerEmail: checkoutData.customerEmail ?? 'test@example.com',
						customerName: checkoutData.customerName,
						customerPhone: checkoutData.customerPhone,
						customerComment: checkoutData.customerComment,
					},
				})

				sessionStorage.removeItem(YOOKASSA_PAYMENT_ID_STORAGE_KEY)
				sessionStorage.removeItem(CHECKOUT_DATA_STORAGE_KEY)

				setStatus('success')
				setMessage('Оплата прошла успешно. Заказ создан.')
			} catch (error) {
				setStatus('error')
				setMessage(
					error instanceof Error
						? error.message
						: 'Не удалось подтвердить оплату.',
				)
			}
		}

		void run()
	}, [confirmOrder])

	return (
		<main className='mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 text-center'>
			<h1 className='font-heading text-4xl font-light text-foreground-heading'>
				{status === 'success' ? 'Спасибо за заказ!' : 'Проверка оплаты...'}
			</h1>

			<p className='mt-4 text-base leading-7 text-foreground'>{message}</p>

			<div className='mt-8 flex gap-3'>
				<Button asChild>
					<Link href='/shop'>В каталог</Link>
				</Button>
			</div>
		</main>
	)
}
