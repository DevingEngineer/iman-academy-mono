'use client'

import { Button } from '@/src/components/ui/Button'
import { IMAGE_MAX_SIZE_MB, IMAGE_TYPES } from '@/src/consts/image-upload'
import { cn } from '@/src/lib/cn'
import { useEffect, useRef, useState } from 'react'
import { FileDropzone } from './FileDropzone'

const aspectRatioClasses = {
	landscape: 'aspect-video',
	square: 'aspect-square',
} as const

type ImageUploadBaseProps = {
	label?: string
	maxSizeMB?: number
	aspectRatio?: keyof typeof aspectRatioClasses
	disabled?: boolean
	className?: string
}

type ImageUploadProps = ImageUploadBaseProps &
	(
		| {
				allowExisting?: false
				value: File | null
				onChange: (file: File | null) => void
		  }
		| {
				allowExisting: true
				value: File | string | null
				onChange: (value: File | string | null) => void
		  }
	)

type LocalImagePreviewProps = {
	file: File
	alt: string
}

const LocalImagePreview = ({ file, alt }: LocalImagePreviewProps) => {
	const imageRef = useRef<HTMLImageElement>(null)

	useEffect(() => {
		const image = imageRef.current

		if (!image) return

		const url = URL.createObjectURL(file)

		image.src = url

		return () => {
			URL.revokeObjectURL(url)
		}
	}, [file])

	return (
		// eslint-disable-next-line @next/next/no-img-element
		<img ref={imageRef} alt={alt} className='h-full w-full object-cover' />
	)
}

export const ImageUpload = ({
	value,
	onChange,
	label = 'Изображение',
	maxSizeMB = IMAGE_MAX_SIZE_MB,
	aspectRatio = 'landscape',
	disabled = false,
	className,
}: ImageUploadProps) => {
	const [replacingValue, setReplacingValue] = useState<File | string | null>(
		null
	)

	const hasImage = Boolean(value)

	const isReplacing = hasImage && replacingValue === value

	const existingImageUrl = typeof value === 'string' ? value : null

	const localFile = value && typeof value !== 'string' ? value : null

	const handleFilesSelected = (files: File[]) => {
		const file = files[0]

		if (!file || disabled) return

		onChange(file)
		setReplacingValue(null)
	}

	const handleRemove = () => {
		if (disabled) return

		onChange(null)
		setReplacingValue(null)
	}

	const handleToggleReplace = () => {
		if (disabled) return

		setReplacingValue(isReplacing ? null : value)
	}

	const formatHint =
		aspectRatio === 'square'
			? 'JPG, PNG, WebP · рекомендуется 1:1'
			: 'JPG, PNG, WebP · рекомендуется 16:9'

	return (
		<div className={cn('min-w-0 space-y-2', className)}>
			<p className='font-medium leading-[138%]'>{label}</p>

			{hasImage && (
				<div className='space-y-3'>
					<div
						className={cn(
							'overflow-hidden rounded-lg border border-color_border_light bg-color_bg_gray',
							aspectRatioClasses[aspectRatio]
						)}
					>
						{localFile ? (
							<LocalImagePreview
								file={localFile}
								alt={`Предпросмотр: ${label}`}
							/>
						) : existingImageUrl ? (
							// eslint-disable-next-line @next/next/no-img-element
							<img
								src={existingImageUrl}
								alt={label}
								className='h-full w-full object-cover'
							/>
						) : null}
					</div>

					{localFile ? (
						<div className='min-w-0'>
							<p
								title={localFile.name}
								className='supporting truncate font-medium'
							>
								{localFile.name}
							</p>

							<p className='caption text-color_text_secondary'>
								{(localFile.size / (1024 * 1024)).toFixed(2)} МБ
							</p>
						</div>
					) : (
						<p className='supporting text-color_text_secondary'>
							Текущее изображение
						</p>
					)}

					<div className='flex flex-wrap justify-end gap-2'>
						<Button
							type='button'
							variant='outlined'
							disabled={disabled}
							aria-expanded={isReplacing}
							onClick={handleToggleReplace}
						>
							{isReplacing ? 'Отменить замену' : 'Заменить'}
						</Button>

						<Button
							type='button'
							variant='outlined'
							color='danger'
							disabled={disabled}
							onClick={handleRemove}
						>
							Удалить
						</Button>
					</div>
				</div>
			)}

			{(!hasImage || isReplacing) && (
				<FileDropzone
					onFilesSelected={handleFilesSelected}
					acceptedTypes={IMAGE_TYPES}
					maxSizeMB={maxSizeMB}
					multiple={false}
					disabled={disabled}
					description='Перетащите изображение сюда'
					buttonLabel='Выбрать изображение'
					hint={formatHint}
				/>
			)}
		</div>
	)
}
