'use client'

import { Button } from '@/src/components/ui/Button'
import { Dialog } from '@/src/components/ui/Dialog'
import type { ButtonColors } from '@/src/types/button'
import type { ReactNode } from 'react'

type ConfirmDialogProps = {
	isOpen: boolean
	title: string
	children?: ReactNode
	confirmLabel?: string
	cancelLabel?: string
	processingLabel?: string
	confirmColor?: ButtonColors
	isProcessing?: boolean
	confirmDisabled?: boolean
	onClose: () => void
	onConfirm: () => void
	className?: string
}

export const ConfirmDialog = ({
	isOpen,
	title,
	children,
	confirmLabel = 'Подтвердить',
	cancelLabel = 'Отмена',
	processingLabel = 'Выполнение...',
	confirmColor = 'primary',
	isProcessing = false,
	confirmDisabled = false,
	onClose,
	onConfirm,
	className,
}: ConfirmDialogProps) => {
	const handleClose = () => {
		if (!isProcessing) {
			onClose()
		}
	}

	const handleConfirm = () => {
		if (!isProcessing && !confirmDisabled) {
			onConfirm()
		}
	}

	return (
		<Dialog
			isOpen={isOpen}
			title={title}
			description={children}
			isProcessing={isProcessing}
			onClose={handleClose}
			className={className}
			footer={
				<>
					<Button
						type='button'
						variant='outlined'
						disabled={isProcessing}
						onClick={handleClose}
						autoFocus
					>
						{cancelLabel}
					</Button>

					<Button
						type='button'
						variant='contained'
						color={confirmColor}
						disabled={isProcessing || confirmDisabled}
						onClick={handleConfirm}
					>
						{isProcessing ? processingLabel : confirmLabel}
					</Button>
				</>
			}
		/>
	)
}
