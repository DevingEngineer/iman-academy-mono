import { cn } from '@/src/lib/cn'
import Link from 'next/link'
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from 'react'

type IconButtonColor = 'default' | 'primary' | 'danger'

type IconButtonSize = 'sm' | 'md' | 'lg'

type IconButtonBaseProps = {
	children: ReactNode
	ariaLabel: string
	className?: string
	size?: IconButtonSize
	color?: IconButtonColor
}

type NativeButtonProps = IconButtonBaseProps &
	Omit<
		ButtonHTMLAttributes<HTMLButtonElement>,
		'children' | 'className' | 'color' | 'aria-label'
	> & {
		href?: never
	}

type LinkButtonProps = IconButtonBaseProps &
	Omit<
		ComponentProps<typeof Link>,
		'children' | 'className' | 'color' | 'aria-label'
	>

type IconButtonProps = NativeButtonProps | LinkButtonProps

const BASE_STYLES =
	'inline-flex shrink-0 items-center justify-center rounded transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-color_brand_primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'

const SIZE_STYLES: Record<IconButtonSize, string> = {
	sm: 'h-7 w-7 [&_svg]:h-4 [&_svg]:w-4',
	md: 'h-8 w-8 [&_svg]:h-5 [&_svg]:w-5',
	lg: 'h-10 w-10 [&_svg]:h-6 [&_svg]:w-6',
}

const COLOR_STYLES: Record<IconButtonColor, string> = {
	default:
		'bg-color_bg_gray text-color_text_primary hover:bg-color_system_light',
	primary:
		'bg-color_bg_gray text-color_brand_primary hover:bg-color_system_light',
	danger: 'bg-color_bg_gray text-color_system_red hover:bg-color_system_light',
}

export const IconButton = ({
	children,
	ariaLabel,
	className,
	size = 'md',
	color = 'default',
	...props
}: IconButtonProps) => {
	const styles = cn(
		BASE_STYLES,
		SIZE_STYLES[size],
		COLOR_STYLES[color],
		className
	)

	if (props.href !== undefined) {
		return (
			<Link {...props} aria-label={ariaLabel} className={styles}>
				{children}
			</Link>
		)
	}

	return (
		<button
			{...props}
			type={props.type ?? 'button'}
			aria-label={ariaLabel}
			className={styles}
		>
			{children}
		</button>
	)
}
