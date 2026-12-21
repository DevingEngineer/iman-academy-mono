'use client'

import { Button } from '@/src/components/ui/Button'
import { cn } from '@/src/lib/cn'
import { useRef, useState } from 'react'

type FileDropzoneProps = {
	onFilesSelected: (files: File[]) => void
	acceptedTypes?: readonly string[]
	maxSizeMB?: number
	multiple?: boolean
	disabled?: boolean
	description?: string
	buttonLabel?: string
	hint?: string
	className?: string
}

export const FileDropzone = ({
	onFilesSelected,
	acceptedTypes = [],
	maxSizeMB = 10,
	multiple = false,
	disabled = false,
	description = 'Перетащите файл сюда',
	buttonLabel = 'Выбрать файл',
	hint,
	className,
}: FileDropzoneProps) => {
	const inputRef = useRef<HTMLInputElement>(null)

	const [isDragging, setIsDragging] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const maxSizeBytes = maxSizeMB * 1024 * 1024

	const handleFiles = (selected: FileList | null) => {
		if (!selected?.length || disabled) return

		const files = Array.from(selected)

		setError(null)

		if (!multiple && files.length > 1) {
			setError('Можно выбрать только один файл.')
			return
		}

		for (const file of files) {
			const isAccepted =
				acceptedTypes.length === 0 ||
				acceptedTypes.some((type) =>
					type.endsWith('/*')
						? file.type.startsWith(type.slice(0, -1))
						: file.type === type
				)

			if (!isAccepted) {
				setError(`Недопустимый формат файла: ${file.name}`)
				return
			}

			if (file.size > maxSizeBytes) {
				setError(`Файл «${file.name}» превышает ${maxSizeMB} МБ.`)
				return
			}

			if (file.size === 0) {
				setError(`Файл «${file.name}» пуст.`)
				return
			}
		}

		onFilesSelected(files)
	}

	const openFilePicker = () => {
		if (!disabled) {
			inputRef.current?.click()
		}
	}

	return (
		<div className={cn('w-full min-w-0 space-y-2', className)}>
			<input
				ref={inputRef}
				type='file'
				accept={acceptedTypes.join(',') || undefined}
				multiple={multiple}
				disabled={disabled}
				aria-label={buttonLabel}
				className='hidden'
				onChange={(event) => {
					handleFiles(event.target.files)
					event.target.value = ''
				}}
			/>

			<div
				onDragOver={(event) => {
					event.preventDefault()

					if (!disabled) {
						setIsDragging(true)
					}
				}}
				onDragLeave={(event) => {
					const relatedTarget = event.relatedTarget

					if (
						!(relatedTarget instanceof Node) ||
						!event.currentTarget.contains(relatedTarget)
					) {
						setIsDragging(false)
					}
				}}
				onDrop={(event) => {
					event.preventDefault()
					setIsDragging(false)

					handleFiles(event.dataTransfer.files)
				}}
				className={cn(
					'flex min-h-[210px] flex-col items-center justify-center gap-3 rounded-[14px] border border-dashed p-5 text-center transition-colors',
					'border-color_system_blue',
					isDragging && 'bg-color_bg_gray',
					error && 'border-color_system_red',
					disabled && 'cursor-not-allowed opacity-50'
				)}
			>
				<svg
					viewBox='0 0 24 24'
					fill='none'
					stroke='currentColor'
					strokeWidth='1.5'
					strokeLinecap='round'
					strokeLinejoin='round'
					className='h-9 w-9 text-color_system_blue'
					aria-hidden='true'
				>
					<path d='M7 18H6a4 4 0 0 1-.9-7.9 7 7 0 0 1 13.8 0A4 4 0 0 1 18 18h-1' />
					<path d='M12 21V12m-4 4 4-4 4 4' />
				</svg>

				<div className='space-y-1'>
					<p className='supporting'>{description}</p>

					<p className='caption text-color_text_secondary'>или</p>
				</div>

				<Button type='button' disabled={disabled} onClick={openFilePicker}>
					{buttonLabel}
				</Button>

				<div className='caption space-y-1 text-color_text_secondary'>
					{hint && <p>{hint}</p>}

					<p>Максимальный размер: {maxSizeMB} МБ</p>
				</div>
			</div>

			{error && (
				<p
					role='alert'
					className='caption break-words text-color_system_red'
				>
					{error}
				</p>
			)}
		</div>
	)
}
