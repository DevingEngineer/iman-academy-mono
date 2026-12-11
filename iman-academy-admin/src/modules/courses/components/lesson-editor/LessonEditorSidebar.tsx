'use client'

import { cn } from '@/src/lib/cn'
import { useId, useState, type ReactNode } from 'react'

type SidebarView = 'lesson' | 'course'

type LessonEditorSidebarProps = {
	lessonContent: ReactNode
	courseNavigation: ReactNode
	stepTypePicker: ReactNode
	disabled?: boolean
}

const SIDEBAR_VIEWS = [
	{ value: 'lesson', label: 'Урок' },
	{ value: 'course', label: 'Курс' },
] as const satisfies readonly {
	value: SidebarView
	label: string
}[]

export const LessonEditorSidebar = ({
	lessonContent,
	courseNavigation,
	stepTypePicker,
	disabled = false,
}: LessonEditorSidebarProps) => {
	const [activeView, setActiveView] = useState<SidebarView>('lesson')

	const [isPickerOpen, setIsPickerOpen] = useState(false)

	const pickerId = useId()

	return (
		<aside
			aria-label='Навигация редактора урока'
			className='flex w-80 min-w-0 shrink-0 flex-col gap-3 self-start w1250:w-[280px] w1050:w-60 w850:w-full'
		>
			<div
				role='group'
				aria-label='Раздел навигации'
				className='grid grid-cols-2 gap-1 rounded-lg border border-color_border_light bg-color_bg_white p-1.5'
			>
				{SIDEBAR_VIEWS.map(({ value, label }) => (
					<button
						key={value}
						type='button'
						aria-pressed={activeView === value}
						onClick={() => setActiveView(value)}
						className={cn(
							'rounded-md px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color_brand_primary',
							activeView === value
								? 'bg-[#EDF2FA] text-color_brand_primary'
								: 'text-color_text_secondary hover:bg-color_bg_gray'
						)}
					>
						{label}
					</button>
				))}
			</div>

			{activeView === 'lesson' ? (
				<div className='flex min-w-0 flex-col gap-3'>
					{lessonContent}

					<button
						type='button'
						aria-expanded={isPickerOpen}
						aria-controls={pickerId}
						disabled={disabled}
						onClick={() => setIsPickerOpen((current) => !current)}
						className='flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-color_brand_primary/30 bg-color_bg_white px-3 py-3 text-sm font-medium text-color_brand_primary transition-colors hover:bg-[#EDF2FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color_brand_primary disabled:cursor-not-allowed disabled:opacity-50'
					>
						<svg
							viewBox='0 0 24 24'
							fill='none'
							stroke='currentColor'
							strokeWidth='1.7'
							strokeLinecap='round'
							aria-hidden='true'
							className='h-4 w-4 shrink-0'
						>
							<path d='M5 12h14' />

							{!isPickerOpen && <path d='M12 5v14' />}
						</svg>

						{isPickerOpen ? 'Скрыть типы' : 'Добавить элемент'}
					</button>

					<div id={pickerId} hidden={!isPickerOpen} className='min-w-0'>
						{isPickerOpen && stepTypePicker}
					</div>
				</div>
			) : (
				<div className='min-w-0'>{courseNavigation}</div>
			)}
		</aside>
	)
}
