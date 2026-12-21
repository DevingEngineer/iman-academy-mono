'use client'

import { cn } from '@/src/lib/cn'
import type { ReactNode } from 'react'
import { useEffect, useId, useRef } from 'react'

type DialogProps = {
	isOpen: boolean
	title: string
	description?: ReactNode
	children?: ReactNode
	footer?: ReactNode
	isProcessing?: boolean
	onClose: () => void
	className?: string
	headerClassName?: string
	descriptionClassName?: string
}

export const Dialog = ({
	isOpen,
	title,
	description,
	children,
	footer,
	isProcessing = false,
	onClose,
	className,
	headerClassName,
	descriptionClassName,
}: DialogProps) => {
	const dialogRef = useRef<HTMLDialogElement>(null)

	const titleId = useId()
	const descriptionId = useId()

	useEffect(() => {
		const dialog = dialogRef.current

		if (!dialog) return

		if (isOpen && !dialog.open) {
			dialog.showModal()
		}

		if (!isOpen && dialog.open) {
			dialog.close()
		}
	}, [isOpen])

	return (
		<dialog
			ref={dialogRef}
			aria-labelledby={titleId}
			aria-describedby={description ? descriptionId : undefined}
			aria-busy={isProcessing}
			onCancel={(event) => {
				event.preventDefault()

				if (!isProcessing) {
					onClose()
				}
			}}
			className={cn(
				'm-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-lg border border-color_border_light bg-color_bg_white p-6 text-color_text_primary shadow-xl backdrop:bg-black/40 backdrop:backdrop-blur-sm w650:p-4',
				className
			)}
		>
			<div className={headerClassName}>
				<h2 id={titleId} className='headline-table text-color_text_primary'>
					{title}
				</h2>

				{description && (
					<div
						id={descriptionId}
						className={cn(
							'mt-3 space-y-3 supporting text-color_text_secondary',
							descriptionClassName
						)}
					>
						{description}
					</div>
				)}
			</div>

			{children}

			{footer && (
				<div className='mt-6 flex flex-wrap justify-end gap-3'>
					{footer}
				</div>
			)}
		</dialog>
	)
}
