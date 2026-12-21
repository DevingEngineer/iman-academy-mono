import {
	buttonBaseStyles,
	buttonColors,
	buttonSizes,
	buttonVariants,
} from '@/src/consts/button'
import { cn } from '@/src/lib/cn'
import type { ButtonProps } from '@/src/types/button'

export const Button = ({
	className,
	children,
	type = 'button',
	variant = 'contained',
	size = 'md',
	color = 'primary',
	...props
}: ButtonProps) => {
	return (
		<button
			{...props}
			type={type}
			className={cn(
				buttonBaseStyles,
				buttonSizes[size],
				buttonVariants[variant],
				buttonColors[color][variant],
				className
			)}
		>
			{children}
		</button>
	)
}
