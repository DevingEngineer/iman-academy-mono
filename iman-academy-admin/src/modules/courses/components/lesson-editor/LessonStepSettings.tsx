import { Checkbox } from '@/src/components/ui/Checkbox'
import { Input } from '@/src/components/ui/Input'
import { Select } from '@/src/components/ui/Select'
import { Textarea } from '@/src/components/ui/Textarea'
import type { ContentStatus, Step } from '../../types/course-types'

type LessonStepMetadata = Pick<
	Step,
	| 'title'
	| 'description'
	| 'status'
	| 'estimatedDurationMinutes'
	| 'isFreePreview'
>

type LessonStepSettingsProps = {
	step: LessonStepMetadata
	onChange: (changes: Partial<LessonStepMetadata>) => void
	disabled?: boolean
}

const STATUS_OPTIONS = [
	{ value: 'draft', label: 'Черновик' },
	{ value: 'published', label: 'Опубликован' },
	{ value: 'archived', label: 'Архив' },
] as const satisfies readonly {
	value: ContentStatus
	label: string
}[]

export const LessonStepSettings = ({
	step,
	onChange,
	disabled = false,
}: LessonStepSettingsProps) => {
	const status = step.status?.toLowerCase() || 'draft'

	const statusLabel =
		STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status

	return (
		<details className='group min-w-0 rounded-lg border border-color_border_light bg-color_bg_white'>
			<summary className='flex cursor-pointer list-none items-center gap-3 rounded-lg p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color_brand_primary [&::-webkit-details-marker]:hidden'>
				<div className='min-w-0 flex-1 space-y-1'>
					<h3 className='text-sm font-semibold text-color_text_primary'>
						Настройки элемента
					</h3>

					<p className='supporting break-words text-color_text_secondary'>
						{statusLabel}

						{step.estimatedDurationMinutes != null && (
							<>
								{' · '}
								{step.estimatedDurationMinutes} мин.
							</>
						)}

						{step.isFreePreview && <> · Бесплатный предпросмотр</>}
					</p>
				</div>

				<svg
					viewBox='0 0 24 24'
					fill='none'
					stroke='currentColor'
					strokeWidth='1.7'
					strokeLinecap='round'
					strokeLinejoin='round'
					aria-hidden='true'
					className='h-5 w-5 shrink-0 text-color_text_secondary transition-transform group-open:rotate-180'
				>
					<path d='m6 9 6 6 6-6' />
				</svg>
			</summary>

			<div className='space-y-4 px-4 pb-4'>
				<div className='space-y-4 border-t border-color_border_light pt-4'>
					<Input
						label='Название'
						value={step.title}
						placeholder='Введите название элемента'
						disabled={disabled}
						onChange={(event) => onChange({ title: event.target.value })}
					/>

					<div className='grid min-w-0 grid-cols-2 gap-4 w650:grid-cols-1'>
						<Select
							label='Статус'
							options={STATUS_OPTIONS}
							value={status}
							disabled={disabled}
							onChange={(event) => {
								const option = STATUS_OPTIONS.find(
									(item) => item.value === event.target.value
								)

								if (option) {
									onChange({ status: option.value })
								}
							}}
						/>

						<Input
							label='Длительность (мин.)'
							type='number'
							min='0'
							value={step.estimatedDurationMinutes ?? ''}
							placeholder='Например, 15'
							disabled={disabled}
							onChange={(event) =>
								onChange({
									estimatedDurationMinutes:
										event.target.value === ''
											? undefined
											: Number(event.target.value),
								})
							}
						/>
					</div>

					<Textarea
						label='Описание'
						value={step.description ?? ''}
						placeholder='Краткое описание учебного элемента'
						supportText='Необязательное поле'
						rows={3}
						className='resize-y'
						disabled={disabled}
						onChange={(event) =>
							onChange({
								description: event.target.value,
							})
						}
					/>
				</div>

				<div className='border-t border-color_border_light pt-4'>
					<label className='flex cursor-pointer items-start gap-3 rounded-md border border-color_border_light bg-color_bg_gray p-3'>
						<Checkbox
							checked={step.isFreePreview ?? false}
							ariaLabel='Бесплатный предпросмотр'
							disabled={disabled}
							onChange={(checked) =>
								onChange({ isFreePreview: checked })
							}
						/>

						<span className='min-w-0 flex-1 space-y-1'>
							<span className='block text-sm font-medium text-color_text_primary'>
								Бесплатный предпросмотр
							</span>

							<span className='caption block text-color_text_secondary'>
								Разрешить ознакомление с этим учебным элементом.
							</span>
						</span>
					</label>
				</div>
			</div>
		</details>
	)
}
