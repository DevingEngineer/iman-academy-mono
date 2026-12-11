'use client'

import { cn } from '@/src/lib/cn'
import { getInitials } from '@/src/lib/getInitials'
import { useState } from 'react'

type AvatarSize = 'sm' | 'md' | 'lg'

type AvatarProps = {
	name?: string | null
	src?: string | null
	size?: AvatarSize
	className?: string
}

const SIZE_STYLES: Record<AvatarSize, string> = {
	sm: 'h-8 w-8 text-xs',
	md: 'h-10 w-10 text-sm',
	lg: 'h-12 w-12 text-base',
}

export const Avatar = ({ name, src, size = 'md', className }: AvatarProps) => {
	const [failedSrc, setFailedSrc] = useState<string | null>(null)

	const initials = getInitials(name)
	const hasImage = Boolean(src && src !== failedSrc)

	return (
		<div
			role='img'
			aria-label={name?.trim() || 'Аватар пользователя'}
			className={cn(
				'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-color_bg_gray font-medium text-color_text_secondary',
				SIZE_STYLES[size],
				className
			)}
		>
			{hasImage && src ? (
				// eslint-disable-next-line @next/next/no-img-element
				<img
					src={src}
					alt=''
					loading='lazy'
					onError={() => setFailedSrc(src)}
					className='h-full w-full object-cover'
				/>
			) : initials ? (
				<span aria-hidden='true'>{initials}</span>
			) : (
				<svg
					viewBox='0 0 24 24'
					fill='none'
					stroke='currentColor'
					strokeWidth='1.5'
					strokeLinecap='round'
					strokeLinejoin='round'
					aria-hidden='true'
					className='h-1/2 w-1/2'
				>
					<circle cx='12' cy='8' r='4' />
					<path d='M4 21v-2a8 8 0 0 1 16 0v2' />
				</svg>
			)}
		</div>
	)
}
