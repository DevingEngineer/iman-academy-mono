'use client'

import { useActiveLink } from '@/src/hooks/useActiveLink'
import { cn } from '@/src/lib/cn'
import type { MatchMode } from '@/src/types/useActiveLink'
import Link from 'next/link'

type NavigationTab = {
	label: string
	href: string
	match?: MatchMode
}

type NavigationTabsProps = {
	items: readonly NavigationTab[]
	ariaLabel: string
	className?: string
}

export const NavigationTabs = ({
	items,
	ariaLabel,
	className,
}: NavigationTabsProps) => {
	const { getActiveLink } = useActiveLink()

	return (
		<nav
			aria-label={ariaLabel}
			className={cn('min-w-0 overflow-x-auto', className)}
		>
			<ul className='flex min-w-max items-center gap-6 border-b border-color_border_light w650:gap-4'>
				{items.map(({ label, href, match = 'exact' }) => {
					const isActive = getActiveLink(href, match)

					return (
						<li key={href}>
							<Link
								href={href}
								aria-current={isActive ? 'page' : undefined}
								className={cn(
									'body-medium block whitespace-nowrap border-b-2 px-1 py-3 transition-colors',
									isActive
										? 'border-color_brand_primary text-color_brand_primary'
										: 'border-transparent text-color_text_secondary hover:text-color_brand_primary'
								)}
							>
								{label}
							</Link>
						</li>
					)
				})}
			</ul>
		</nav>
	)
}
