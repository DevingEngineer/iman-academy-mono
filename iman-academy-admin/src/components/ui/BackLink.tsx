'use client'

import Link from 'next/link'
import { useNavigationGuard } from '../../providers/navigation-guard-provider'

type BackLinkProps = {
	href: string
	label: string
}

export const BackLink = ({ href, label }: BackLinkProps) => {
	const { canNavigate } = useNavigationGuard()

	return (
		<Link
			href={href}
			onNavigate={(event) => {
				if (!canNavigate()) {
					event.preventDefault()
				}
			}}
			className='supporting inline-flex items-center gap-2 font-medium text-color_text_primary transition-opacity hover:opacity-70'
		>
			<svg
				viewBox='0 0 24 24'
				fill='none'
				stroke='currentColor'
				strokeWidth='1.7'
				strokeLinecap='round'
				strokeLinejoin='round'
				aria-hidden='true'
				className='h-5 w-5'
			>
				<path d='m12 19-7-7 7-7M5 12h14' />
			</svg>

			{label}
		</Link>
	)
}
