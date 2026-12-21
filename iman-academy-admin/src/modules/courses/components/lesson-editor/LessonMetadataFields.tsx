import { Input } from '@/src/components/ui/Input'
import { Textarea } from '@/src/components/ui/Textarea'
import type { SubModule } from '../../types/course-types'

type LessonMetadata = Pick<
	SubModule,
	'title' | 'description' | 'estimatedDurationMinutes'
>

type LessonMetadataFieldsProps = {
	metadata: LessonMetadata
	onChange: (field: keyof LessonMetadata, value: string) => void
	disabled?: boolean
}

export const LessonMetadataFields = ({
	metadata,
	onChange,
	disabled = false,
}: LessonMetadataFieldsProps) => (
	<details className='group min-w-0 rounded-lg border border-color_border_light bg-color_bg_white'>
		<summary className='flex cursor-pointer list-none items-center gap-3 rounded-lg p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color_brand_primary [&::-webkit-details-marker]:hidden'>
			<div className='min-w-0 flex-1 space-y-1'>
				<h3 className='text-sm font-semibold text-color_text_primary'>
					Основная информация
				</h3>

				<p className='supporting break-words text-color_text_secondary'>
					{metadata.title.trim() || 'Без названия'}

					{metadata.estimatedDurationMinutes != null && (
						<>
							{' · '}
							{metadata.estimatedDurationMinutes} мин.
						</>
					)}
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

		<div className='px-4 pb-4'>
			<div className='grid min-w-0 grid-cols-2 gap-4 border-t border-color_border_light pt-4 w650:grid-cols-1'>
				<Input
					label='Название урока'
					value={metadata.title}
					placeholder='Введите название урока'
					disabled={disabled}
					onChange={(event) => onChange('title', event.target.value)}
				/>

				<Input
					label='Длительность (мин.)'
					type='number'
					min='0'
					value={metadata.estimatedDurationMinutes ?? ''}
					placeholder='Например, 15'
					disabled={disabled}
					onChange={(event) =>
						onChange('estimatedDurationMinutes', event.target.value)
					}
				/>

				<div className='col-span-2 min-w-0 w650:col-span-1'>
					<Textarea
						label='Описание урока'
						value={metadata.description ?? ''}
						placeholder='Кратко опишите содержание урока'
						supportText='Необязательное поле'
						rows={3}
						className='resize-y'
						disabled={disabled}
						onChange={(event) =>
							onChange('description', event.target.value)
						}
					/>
				</div>
			</div>
		</div>
	</details>
)
