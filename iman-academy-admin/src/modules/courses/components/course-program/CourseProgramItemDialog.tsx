'use client'

import { Dialog } from '@/src/components/ui/Dialog'
import type { ComponentProps } from 'react'
import { CourseProgramItemForm } from './CourseProgramItemForm'

type ItemFormProps = ComponentProps<typeof CourseProgramItemForm>

type CourseProgramItemDialogProps = Pick<
	ItemFormProps,
	'entity' | 'mode' | 'initialValues' | 'onSubmit'
> & {
	isOpen: boolean
	onClose: () => void
	parentModuleTitle?: string
	itemId?: string
	isProcessing?: boolean
}

const DIALOG_TITLES = {
	module: {
		create: 'Добавить модуль',
		edit: 'Редактировать модуль',
	},
	lesson: {
		create: 'Добавить урок',
		edit: 'Редактировать урок',
	},
} as const

export const CourseProgramItemDialog = ({
	isOpen,
	entity,
	mode,
	initialValues,
	onSubmit,
	onClose,
	parentModuleTitle,
	itemId,
	isProcessing = false,
}: CourseProgramItemDialogProps) => {
	const handleClose = () => {
		if (!isProcessing) {
			onClose()
		}
	}

	const title = DIALOG_TITLES[entity][mode]

	const description =
		entity === 'lesson' && parentModuleTitle
			? `Модуль: ${parentModuleTitle}`
			: entity === 'module'
			? 'Укажите информацию о разделе программы курса.'
			: 'Укажите основную информацию об уроке.'

	const formKey = `${entity}:${mode}:${itemId ?? 'new'}`

	return (
		<Dialog
			isOpen={isOpen}
			title={title}
			description={description}
			isProcessing={isProcessing}
			onClose={handleClose}
			className='fixed inset-0 h-fit'
			headerClassName='mb-5 space-y-2'
			descriptionClassName='mt-0 space-y-0 break-words'
		>
			{isOpen && (
				<CourseProgramItemForm
					key={formKey}
					entity={entity}
					mode={mode}
					initialValues={initialValues}
					onSubmit={isProcessing ? undefined : onSubmit}
					onCancel={handleClose}
				/>
			)}
		</Dialog>
	)
}
