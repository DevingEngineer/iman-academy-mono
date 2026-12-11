import { Checkbox } from '@/src/components/ui/Checkbox'
import { Input } from '@/src/components/ui/Input'
import type {
	QuizSettingsChanges,
	QuizSettingsFields,
} from '../../../types/lesson-editor.types'
import { LessonStepIcon } from '../shared/lesson-step.config'

type QuizSettingsProps = {
	settings: QuizSettingsFields
	onChange: (changes: QuizSettingsChanges) => void
	disabled?: boolean
}

export const QuizSettings = ({
	settings,
	onChange,
	disabled = false,
}: QuizSettingsProps) => (
	<section
		aria-label='Настройки тестирования'
		className='min-w-0 space-y-4 rounded-lg border border-color_border_light bg-color_bg_white p-5 w650:p-4'
	>
		<div className='flex items-center gap-3'>
			<span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#EDF2FA] text-color_brand_primary'>
				<LessonStepIcon type='Quiz' />
			</span>

			<div className='min-w-0 space-y-1'>
				<h3 className='text-base font-semibold text-color_text_primary'>
					Настройки тестирования
				</h3>

				<p className='supporting text-color_text_secondary'>
					Условия прохождения и повторных попыток.
				</p>
			</div>
		</div>

		<div className='grid min-w-0 grid-cols-2 gap-4 border-t border-color_border_light pt-4 w650:grid-cols-1'>
			<Input
				label='Проходной балл (%)'
				type='number'
				min='0'
				max='100'
				value={settings.passingScorePercent}
				supportText='От 0 до 100%'
				disabled={disabled}
				onChange={(event) =>
					onChange({
						passingScorePercent: Number(event.target.value),
					})
				}
			/>

			<Input
				label='Лимит времени (сек.)'
				type='number'
				min='1'
				value={settings.timeLimitSeconds ?? ''}
				placeholder='Без ограничения'
				supportText='Необязательное поле'
				disabled={disabled}
				onChange={(event) =>
					onChange({
						timeLimitSeconds:
							event.target.value === ''
								? undefined
								: Number(event.target.value),
					})
				}
			/>
		</div>

		<div className='border-t border-color_border_light pt-4'>
			<label className='flex items-start gap-3 rounded-md border border-color_border_light bg-color_bg_gray p-3'>
				<Checkbox
					checked={settings.allowRetake}
					ariaLabel='Разрешить повторную попытку'
					disabled={disabled}
					onChange={(checked) =>
						onChange({
							allowRetake: checked,
						})
					}
				/>

				<span className='min-w-0 flex-1 space-y-1'>
					<span className='block text-sm font-medium text-color_text_primary'>
						Разрешить повторную попытку
					</span>

					<span className='caption block text-color_text_secondary'>
						Ученик сможет пройти тест повторно.
					</span>
				</span>
			</label>
		</div>
	</section>
)
