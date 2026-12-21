import { cn } from '@/src/lib/cn'
import type { ReactNode } from 'react'

export type StatusBadgeVariant =
	| 'success'
	| 'warning'
	| 'danger'
	| 'neutral'
	| 'info'

type StatusBadgeProps = {
	children: ReactNode
	variant?: StatusBadgeVariant
	className?: string
}

const VARIANT_STYLES: Record<StatusBadgeVariant, string> = {
	success: 'bg-color_system_green text-color_text_primary',
	warning: 'bg-color_brand_accent text-color_text_primary',
	danger: 'bg-color_system_red text-color_text_white',
	neutral: 'bg-color_system_black text-color_text_white',
	info: 'bg-color_system_light text-color_brand_primary',
}

export const StatusBadge = ({
	children,
	variant = 'neutral',
	className,
}: StatusBadgeProps) => {
	return (
		<span
			className={cn(
				'supporting inline-flex items-center justify-center whitespace-nowrap rounded-full px-3 py-1',
				VARIANT_STYLES[variant],
				className
			)}
		>
			{children}
		</span>
	)
}
