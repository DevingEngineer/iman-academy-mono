'use client'

import dynamic from 'next/dynamic'
import type { ContentStep } from '../../../types/course-types'
import { LessonStepIcon } from '../shared/lesson-step.config'

const CustomContentCkEditor = dynamic(
	() => import('@/src/components/CustomContentCkEditor'),
	{
		ssr: false,
		loading: () => (
			<div
				role='status'
				className='min-w-0 overflow-hidden rounded-md border border-color_border_light motion-safe:animate-pulse'
			>
				<div className='h-12 border-b border-color_border_light bg-color_bg_gray' />

				<div className='min-h-[400px] bg-color_bg_white p-4'>
					<p className='supporting text-color_text_secondary'>
						Загрузка редактора...
					</p>
				</div>
			</div>
		),
	}
)

type ContentStepEditorProps = {
	value: ContentStep['body']
	onChange: (value: ContentStep['body']) => void
	disabled?: boolean
}

export const ContentStepEditor = ({
	value,
	onChange,
	disabled = false,
}: ContentStepEditorProps) => (
	<section
		aria-label='Редактор учебного материала'
		className='min-w-0 space-y-4 rounded-lg border border-color_border_light bg-color_bg_white p-5 w650:p-4'
	>
		<div className='flex items-center gap-3'>
			<span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#EDF2FA] text-color_brand_primary'>
				<LessonStepIcon type='Content' />
			</span>

			<div className='min-w-0 space-y-1'>
				<h3 className='text-base font-semibold text-color_text_primary'>
					Учебный материал
				</h3>

				<p className='supporting text-color_text_secondary'>
					Добавьте текст и оформите содержание урока.
				</p>
			</div>
		</div>

		<div className='min-w-0 space-y-2 border-t border-color_border_light pt-4'>
			<h4 className='text-sm font-medium text-color_text_primary'>
				Содержание материала
			</h4>

			<div className='min-w-0 overflow-hidden rounded-md'>
				<CustomContentCkEditor
					value={value}
					onChange={onChange}
					disabled={disabled}
				/>
			</div>

			<p className='caption text-color_text_secondary'>
				Используйте инструменты форматирования для оформления материала.
			</p>
		</div>
	</section>
)
