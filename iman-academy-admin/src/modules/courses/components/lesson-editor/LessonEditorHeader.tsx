import { Button } from '@/src/components/ui/Button'

type LessonEditorHeaderProps = {
	title: string
	stepsCount: number
	isDirty: boolean
	isSaving: boolean
	saveError?: string | null
	onCancel: () => void
	onSave: () => void | Promise<void>
}

const pluralRules = new Intl.PluralRules('ru-RU')

const formatStepsCount = (count: number): string => {
	const category = pluralRules.select(count)

	const label =
		category === 'one'
			? 'учебный элемент'
			: category === 'few'
			? 'учебных элемента'
			: 'учебных элементов'

	return `${count} ${label}`
}

export const LessonEditorHeader = ({
	title,
	stepsCount,
	isDirty,
	isSaving,
	saveError,
	onCancel,
	onSave,
}: LessonEditorHeaderProps) => (
	<header
		aria-busy={isSaving}
		className='min-w-0 space-y-4 rounded-lg border border-[#E2E5EA] bg-color_bg_white p-5 w650:p-4'
	>
		<div className='flex flex-wrap items-center justify-between gap-4'>
			<div className='min-w-0 flex-1 space-y-1'>
				<p className='caption text-color_text_secondary'>Редактор урока</p>

				<h2 className='break-words text-xl font-semibold text-color_text_primary'>
					{title.trim() || 'Без названия'}
				</h2>

				<p className='supporting text-color_text_secondary'>
					{formatStepsCount(stepsCount)}
				</p>
			</div>

			<div className='flex shrink-0 flex-wrap items-center gap-3 w650:w-full'>
				<Button
					type='button'
					variant='outlined'
					disabled={isSaving}
					onClick={onCancel}
					className='w650:flex-1'
				>
					Отмена
				</Button>

				<Button
					type='button'
					disabled={isSaving}
					onClick={onSave}
					className='w650:flex-1'
				>
					{isSaving ? (
						<svg
							viewBox='0 0 24 24'
							fill='none'
							stroke='currentColor'
							strokeWidth='2'
							strokeLinecap='round'
							aria-hidden='true'
							className='h-4 w-4 shrink-0 motion-safe:animate-spin'
						>
							<path d='M21 12a9 9 0 1 1-9-9' />
						</svg>
					) : (
						<svg
							viewBox='0 0 24 24'
							fill='none'
							stroke='currentColor'
							strokeWidth='1.7'
							strokeLinecap='round'
							strokeLinejoin='round'
							aria-hidden='true'
							className='h-4 w-4 shrink-0'
						>
							<path d='M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12l4 4v12a2 2 0 0 1-2 2Z' />
							<path d='M7 3v6h10V3M7 21v-8h10v8' />
						</svg>
					)}

					{isSaving ? 'Сохранение...' : 'Сохранить урок'}
				</Button>
			</div>
		</div>

		{(isDirty || isSaving) && (
			<div
				role='status'
				className='flex items-center gap-2 border-t border-color_border_light pt-3'
			>
				<span
					aria-hidden='true'
					className='h-2 w-2 shrink-0 rounded-full bg-[#FFBF00]'
				/>

				<p className='supporting text-color_text_secondary'>
					{isSaving
						? 'Сохранение изменений...'
						: 'Есть несохранённые изменения'}
				</p>
			</div>
		)}

		{saveError && (
			<div
				role='alert'
				className='flex items-start gap-3 rounded-md border border-color_system_red/20 bg-color_system_red/5 p-3'
			>
				<svg
					viewBox='0 0 24 24'
					fill='none'
					stroke='currentColor'
					strokeWidth='1.7'
					strokeLinecap='round'
					aria-hidden='true'
					className='mt-0.5 h-5 w-5 shrink-0 text-color_system_red'
				>
					<circle cx='12' cy='12' r='10' />
					<path d='M12 8v4M12 16h.01' />
				</svg>

				<div className='min-w-0 space-y-1'>
					<p className='text-sm font-medium text-color_system_red'>
						Не удалось сохранить урок
					</p>

					<p className='supporting break-words text-color_text_secondary'>
						{saveError}
					</p>
				</div>
			</div>
		)}
	</header>
)
