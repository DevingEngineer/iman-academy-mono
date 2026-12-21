import type { StepType } from '../../../types/course-types'

type LessonStepConfig = {
	label: string
	description: string
}

export const LESSON_STEP_CONFIG = {
	Video: {
		label: 'Видео',
		description: 'Видеоматериал по ссылке',
	},
	Content: {
		label: 'Учебный материал',
		description: 'Текст и форматированный контент',
	},
	Quiz: {
		label: 'Тестирование',
		description: 'Вопросы для проверки знаний',
	},
} as const satisfies Record<StepType, LessonStepConfig>

type LessonStepIconProps = {
	type: StepType
}

export const LessonStepIcon = ({ type }: LessonStepIconProps) => (
	<svg
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='1.7'
		strokeLinecap='round'
		strokeLinejoin='round'
		aria-hidden='true'
		className='h-5 w-5 shrink-0'
	>
		{type === 'Video' && (
			<>
				<circle cx='12' cy='12' r='9' />
				<path d='m10 8 6 4-6 4V8Z' />
			</>
		)}

		{type === 'Content' && (
			<>
				<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z' />
				<path d='M14 2v6h6M8 13h8M8 17h8' />
			</>
		)}

		{type === 'Quiz' && (
			<>
				<rect x='5' y='4' width='14' height='18' rx='2' />
				<rect x='9' y='2' width='6' height='4' rx='1' />
				<path d='m8 11 1 1 2-2M13 11h3M8 16h1M13 16h3' />
			</>
		)}
	</svg>
)
