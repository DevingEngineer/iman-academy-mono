import { cn } from '@/src/lib/cn'
import type { ReactNode } from 'react'

type FiltersBarProps = {
	children: ReactNode
	className?: string
}

export const FiltersBar = ({ children, className }: FiltersBarProps) => {
	return (
		<div
			className={cn(
				'flex min-w-0 flex-wrap items-center gap-3 rounded-lg border border-color_border_light bg-color_bg_white p-5 w650:p-3',
				className
			)}
		>
			{children}
		</div>
	)
}
