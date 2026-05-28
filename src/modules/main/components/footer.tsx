import type { Footer as FooterType, Media } from '@/payload-types'
import Image from 'next/image'
import Link from 'next/link'

interface FooterProps {
	footer: FooterType
}

export const Footer = ({ footer }: FooterProps) => {
	const logo =
		typeof footer.logoImage === 'object' ? (footer.logoImage as Media) : null

	return (
		<footer className='mx-auto mb-6 mt-12 w-[calc(100%-24px)] max-w-[1120px] rounded-[22px] bg-[#f1eee7] px-5 py-8 text-sm text-foreground sm:mb-8 sm:w-[calc(100%-32px)] sm:px-7 sm:py-10 md:px-9 lg:mt-16 lg:rounded-[24px] lg:px-[52px] lg:py-[52px]'>
			<div className='grid gap-8 text-center sm:text-left lg:grid-cols-[minmax(220px,1fr)_minmax(120px,auto)_minmax(140px,auto)_minmax(220px,280px)] lg:gap-10 xl:gap-15'>
				<div>
					{logo?.url && (
						<Image
							src={logo.url}
							alt={logo.alt}
							width={204}
							height={60}
							className='mx-auto h-auto w-[168px] sm:mx-0 sm:w-[204px] lg:w-[220px]'
						/>
					)}

					<p className='mx-auto mt-4 max-w-[260px] text-[12px] font-semibold leading-[21px] text-[#665a51] sm:mx-0 sm:max-w-[320px]'>
						{footer.description}
					</p>
				</div>

				<div className='grid gap-8 sm:grid-cols-2 md:grid-cols-[minmax(120px,1fr)_minmax(140px,1fr)_minmax(220px,1.45fr)] md:gap-x-10 lg:contents'>
					<nav aria-label='Навигация в футере'>
						<h2 className='text-[14px] font-bold text-foreground-heading'>
							Меню
						</h2>

						<ul className='mt-3 space-y-1 text-[13px] leading-[21px]'>
							{footer.menuItems?.map(item => (
								<li key={item.id || item.href}>
									<Link
										href={item.href}
										className='inline-flex min-h-8 items-center rounded-md transition-colors hover:text-foreground-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78967]/45'
									>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<nav aria-label='Документы'>
						<h2 className='text-[14px] font-bold text-foreground-heading'>
							Документы
						</h2>

						<ul className='mt-3 space-y-1 text-[13px] leading-[21px]'>
							{footer?.documentLinks?.map(item => (
								<li key={item.id || item.href}>
									<Link
										href={item.href}
										className='inline-flex min-h-8 items-center rounded-md transition-colors hover:text-foreground-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78967]/45'
									>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<section>
						<h2 className='text-[14px] font-bold text-foreground-heading'>
							Контакты
						</h2>
						<div className='mt-3 flex flex-col items-center gap-2 text-[13px] leading-[21px] sm:items-start'>
							<p className='max-w-[280px]'>{footer.contacts.address}</p>

							<a
								href={`tel:${footer.contacts.phone.replace(/\D/g, '')}`}
								className='inline-flex min-h-8 items-center rounded-md font-semibold text-foreground-heading transition-colors hover:text-[#8D6E50] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78967]/45'
							>
								{footer.contacts.phone}
							</a>
							<a
								href={`mailto:${footer.contacts.email}`}
								className='inline-flex min-h-8 w-fit items-center rounded-md underline underline-offset-4 transition-colors hover:text-foreground-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78967]/45'
							>
								{footer.contacts.email}
							</a>
						</div>

						<ul className='mt-5 flex flex-wrap justify-center gap-2.5 sm:justify-start'>
							{footer?.socialLinks?.map(item => (
								<li key={item.id || item.href}>
									<Link
										href={item.href}
										aria-label={item.label}
										className='flex size-9 items-center justify-center rounded-full bg-foreground-heading text-[11px] font-bold text-[#F1EEE7] transition-colors hover:bg-[#8D6E50] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78967]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f1eee7]'
									>
										{item.label.slice(0, 1)}
									</Link>
								</li>
							))}
						</ul>
					</section>
				</div>
			</div>

			<div className='mt-10 border-t border-[#ddd8c9] pt-6 text-center text-xs font-semibold leading-[21px] text-[#8D7963] sm:mt-12 sm:pt-7 sm:text-left lg:mt-16'>
				<p>{footer.copyright}</p>
			</div>
		</footer>
	)
}
