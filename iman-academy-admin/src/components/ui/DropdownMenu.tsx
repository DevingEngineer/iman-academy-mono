'use client'

import { IconButton } from '@/src/components/ui/IconButton'
import { cn } from '@/src/lib/cn'
import type { KeyboardEvent, MouseEvent, ReactNode } from 'react'
import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export type DropdownMenuItem = {
	id: string
	label: string
	icon?: ReactNode
	color?: 'default' | 'danger'
	disabled?: boolean
	onClick: () => void
}

type DropdownMenuProps = {
	items: readonly DropdownMenuItem[]
	ariaLabel?: string
	disabled?: boolean
	className?: string
	trigger?: ReactNode
	triggerClassName?: string
}

type MenuPosition = {
	left: number
	width: number
	maxHeight: number
	top?: number
	bottom?: number
}

const MENU_WIDTH = 200
const MENU_GAP = 4
const VIEWPORT_PADDING = 8

const getMenuPosition = (trigger: HTMLElement): MenuPosition => {
	const rect = trigger.getBoundingClientRect()

	const width = Math.max(
		0,
		Math.min(MENU_WIDTH, window.innerWidth - VIEWPORT_PADDING * 2)
	)
	const left = Math.max(
		VIEWPORT_PADDING,
		Math.min(rect.right - width, window.innerWidth - width - VIEWPORT_PADDING)
	)

	const spaceBelow =
		window.innerHeight - rect.bottom - MENU_GAP - VIEWPORT_PADDING

	const spaceAbove = rect.top - MENU_GAP - VIEWPORT_PADDING

	const opensAbove = spaceBelow < 240 && spaceAbove > spaceBelow

	return {
		left,
		width,
		maxHeight: Math.max(0, opensAbove ? spaceAbove : spaceBelow),
		...(opensAbove
			? {
					bottom: window.innerHeight - rect.top + MENU_GAP,
			  }
			: {
					top: rect.bottom + MENU_GAP,
			  }),
	}
}

export const DropdownMenu = ({
	items,
	ariaLabel = 'Дополнительные действия',
	disabled = false,
	className,
	trigger,
	triggerClassName,
}: DropdownMenuProps) => {
	const menuId = useId()

	const triggerRef = useRef<HTMLDivElement>(null)
	const menuRef = useRef<HTMLDivElement>(null)

	const [position, setPosition] = useState<MenuPosition | null>(null)

	const isDisabled =
		disabled || items.length === 0 || items.every((item) => item.disabled)

	const isOpen = position !== null && !isDisabled

	const closeMenu = (restoreFocus = false) => {
		setPosition(null)

		if (restoreFocus) {
			triggerRef.current?.querySelector('button')?.focus()
		}
	}

	const handleTriggerClick = (event: MouseEvent<HTMLButtonElement>) => {
		if (isOpen) {
			closeMenu()
			return
		}

		setPosition(getMenuPosition(event.currentTarget))
	}

	useEffect(() => {
		if (!isOpen) return

		menuRef.current
			?.querySelector<HTMLButtonElement>('button:not(:disabled)')
			?.focus()

		const handlePointerDown = (event: PointerEvent) => {
			const target = event.target

			if (!(target instanceof Node)) return

			if (
				!triggerRef.current?.contains(target) &&
				!menuRef.current?.contains(target)
			) {
				setPosition(null)
			}
		}

		const handleScroll = (event: Event) => {
			const target = event.target

			if (target instanceof Node && menuRef.current?.contains(target)) {
				return
			}

			setPosition(null)
		}

		const handleResize = () => {
			setPosition(null)
		}

		document.addEventListener('pointerdown', handlePointerDown)

		window.addEventListener('scroll', handleScroll, true)

		window.addEventListener('resize', handleResize)

		return () => {
			document.removeEventListener('pointerdown', handlePointerDown)

			window.removeEventListener('scroll', handleScroll, true)

			window.removeEventListener('resize', handleResize)
		}
	}, [isOpen])

	const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.key === 'Escape') {
			event.preventDefault()
			event.stopPropagation()
			closeMenu(true)
			return
		}

		if (event.key === 'Tab') {
			closeMenu(true)
			return
		}

		const navigationKeys = ['ArrowDown', 'ArrowUp', 'Home', 'End']

		if (!navigationKeys.includes(event.key)) return

		const buttons = Array.from(
			menuRef.current?.querySelectorAll<HTMLButtonElement>(
				'button:not(:disabled)'
			) ?? []
		)

		if (buttons.length === 0) return

		event.preventDefault()

		const currentIndex = buttons.findIndex(
			(button) => button === document.activeElement
		)

		let nextIndex = currentIndex

		switch (event.key) {
			case 'ArrowDown':
				nextIndex = (currentIndex + 1) % buttons.length
				break

			case 'ArrowUp':
				nextIndex =
					currentIndex === -1
						? buttons.length - 1
						: (currentIndex - 1 + buttons.length) % buttons.length
				break

			case 'Home':
				nextIndex = 0
				break

			case 'End':
				nextIndex = buttons.length - 1
				break
		}

		buttons[nextIndex]?.focus()
	}

	return (
		<div ref={triggerRef} className={cn('inline-flex shrink-0', className)}>
			{trigger !== undefined ? (
				<button
					type='button'
					aria-label={ariaLabel}
					aria-haspopup='menu'
					aria-expanded={isOpen}
					aria-controls={isOpen ? menuId : undefined}
					disabled={isDisabled}
					onClick={handleTriggerClick}
					className={cn(
						'focus-visible:ring-2 focus-visible:ring-color_brand_primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
						triggerClassName
					)}
				>
					{trigger}
				</button>
			) : (
				<IconButton
					ariaLabel={ariaLabel}
					aria-haspopup='menu'
					aria-expanded={isOpen}
					aria-controls={isOpen ? menuId : undefined}
					title={ariaLabel}
					disabled={isDisabled}
					onClick={handleTriggerClick}
				>
					<svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
						<circle cx='5' cy='12' r='1.8' />
						<circle cx='12' cy='12' r='1.8' />
						<circle cx='19' cy='12' r='1.8' />
					</svg>
				</IconButton>
			)}

			{isOpen &&
				position &&
				createPortal(
					<div
						ref={menuRef}
						id={menuId}
						role='menu'
						aria-label={ariaLabel}
						onKeyDown={handleMenuKeyDown}
						style={position}
						className='fixed z-40 overflow-y-auto rounded-lg border border-color_border_light bg-color_bg_white p-1 shadow-lg'
					>
						{items.map((item) => (
							<button
								key={item.id}
								type='button'
								role='menuitem'
								tabIndex={-1}
								disabled={item.disabled}
								onClick={() => {
									closeMenu(true)
									item.onClick()
								}}
								className={cn(
									'supporting flex w-full items-center gap-2 rounded px-3 py-2 text-left transition-colors enabled:hover:bg-color_bg_gray focus-visible:bg-color_bg_gray focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
									item.color === 'danger'
										? 'text-color_system_red'
										: 'text-color_text_primary'
								)}
							>
								{item.icon && (
									<span
										aria-hidden='true'
										className='flex h-4 w-4 shrink-0 items-center justify-center'
									>
										{item.icon}
									</span>
								)}

								<span className='min-w-0 break-words'>
									{item.label}
								</span>
							</button>
						))}
					</div>,
					document.body
				)}
		</div>
	)
}
