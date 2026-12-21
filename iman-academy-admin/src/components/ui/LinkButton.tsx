import {
	buttonBaseStyles,
	buttonColors,
	buttonSizes,
	buttonVariants,
} from '@/src/consts/button'
import { cn } from '@/src/lib/cn'
import type {
	ButtonColors,
	ButtonSizes,
	ButtonVariants,
} from '@/src/types/button'
import Link from 'next/link'
import type { ComponentProps } from 'react'

type LinkButtonProps = ComponentProps<typeof Link> & {
	variant?: ButtonVariants
	size?: ButtonSizes
	color?: ButtonColors
}

export const LinkButton = ({
	className,
	children,
	variant = 'contained',
	size = 'md',
	color = 'primary',
	...props
}: LinkButtonProps) => {
	return (
		<Link
			{...props}
			className={cn(
				buttonBaseStyles,
				buttonSizes[size],
				buttonVariants[variant],
				buttonColors[color][variant],
				className
			)}
		>
			{children}
		</Link>
	)
}
