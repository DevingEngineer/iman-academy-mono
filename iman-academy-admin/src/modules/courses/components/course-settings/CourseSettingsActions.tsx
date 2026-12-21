import { Button } from '@/src/components/ui/Button'

type CourseSettingsActionsProps = {
	hasUnsavedChanges: boolean
	isSubmitting?: boolean
	onReset: () => void
}

export const CourseSettingsActions = ({
	hasUnsavedChanges,
	isSubmitting = false,
	onReset,
}: CourseSettingsActionsProps) => {
	if (!hasUnsavedChanges && !isSubmitting) return null

	return (
		<div className='sticky bottom-4 z-10 rounded-lg border border-color_border_light bg-color_bg_white p-4 shadow-md'>
			<div className='flex flex-wrap items-center justify-between gap-4'>
				<div role='status' className='flex min-w-0 items-center gap-2'>
					<span
						aria-hidden='true'
						className='h-2 w-2 shrink-0 rounded-full bg-[#FFBF00]'
					/>

					<p className='supporting text-color_text_secondary'>
						{isSubmitting
							? 'Сохранение изменений...'
							: 'Есть несохранённые изменения'}
					</p>
				</div>

				<div className='flex flex-wrap items-center justify-end gap-3 w650:w-full'>
					<Button
						type='button'
						variant='outlined'
						onClick={onReset}
						disabled={isSubmitting}
						className='w650:flex-1'
					>
						Отменить
					</Button>

					<Button
						type='submit'
						disabled={!hasUnsavedChanges || isSubmitting}
						className='w650:flex-1'
					>
						{isSubmitting ? 'Сохранение...' : 'Сохранить изменения'}
					</Button>
				</div>
			</div>
		</div>
	)
}
