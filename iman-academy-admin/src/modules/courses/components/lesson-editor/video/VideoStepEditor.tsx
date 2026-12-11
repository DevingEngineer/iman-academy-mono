import { Input } from '@/src/components/ui/Input'
import type { VideoStep } from '../../../types/course-types'
import { LessonStepIcon } from '../shared/lesson-step.config'

type VideoStepFields = Pick<VideoStep, 'videoUrl' | 'durationSeconds'>

type VideoStepEditorProps = {
	step: VideoStepFields
	onChange: (changes: Partial<VideoStepFields>) => void
	disabled?: boolean
}

export const VideoStepEditor = ({
	step,
	onChange,
	disabled = false,
}: VideoStepEditorProps) => (
	<section
		aria-label='Редактор видеоматериала'
		className='min-w-0 space-y-4 rounded-lg border border-color_border_light bg-color_bg_white p-5 w650:p-4'
	>
		<div className='flex items-center gap-3'>
			<span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#EDF2FA] text-color_brand_primary'>
				<LessonStepIcon type='Video' />
			</span>

			<div className='min-w-0 space-y-1'>
				<h3 className='text-base font-semibold text-color_text_primary'>
					Видеоматериал
				</h3>

				<p className='supporting text-color_text_secondary'>
					Настройте ссылку и продолжительность видео.
				</p>
			</div>
		</div>

		<div className='space-y-4 border-t border-color_border_light pt-4'>
			<Input
				label='URL видео'
				type='url'
				value={step.videoUrl}
				placeholder='https://...'
				supportText='Укажите ссылку на видеоматериал.'
				disabled={disabled}
				onChange={(event) =>
					onChange({
						videoUrl: event.target.value,
					})
				}
			/>

			<Input
				label='Длительность видео (сек.) *'
				type='number'
				min='1'
				required
				value={step.durationSeconds || ''}
				placeholder='Например, 600'
				supportText='Укажите продолжительность видео в секундах.'
				disabled={disabled}
				onChange={(event) =>
					onChange({
						durationSeconds: Number(event.target.value),
					})
				}
			/>
		</div>
	</section>
)
