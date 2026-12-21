import type { ButtonHTMLAttributes } from 'react'

export type ButtonVariants = 'contained' | 'outlined'

export type ButtonSizes = 'lg' | 'md' | 'sm'

export type ButtonColors = 'primary' | 'success' | 'warning' | 'danger'

export type ButtonProps = Omit<
	ButtonHTMLAttributes<HTMLButtonElement>,
	'color'
> & {
	size?: ButtonSizes
	variant?: ButtonVariants
	color?: ButtonColors
}
