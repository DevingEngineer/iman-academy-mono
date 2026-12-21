import { cn } from '@/src/lib/cn'
import type { ReactNode } from 'react'

type FiltersGroupProps = {
	children: ReactNode
	className?: string
}

export const FiltersGroup = ({ children, className }: FiltersGroupProps) => {
	return (
		<div
			className={cn(
				'flex min-w-0 flex-1 flex-wrap items-center gap-3',
				'[&>*]:min-w-[120px]',
				'w850:basis-full',
				'w650:[&>*]:basis-[calc(50%-6px)]',
				className
			)}
		>
			{children}
		</div>
	)
}
