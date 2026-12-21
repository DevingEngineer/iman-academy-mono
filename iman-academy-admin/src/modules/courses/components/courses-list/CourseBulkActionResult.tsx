'use client'

import { IconButton } from '@/src/components/ui/IconButton'
import { cn } from '@/src/lib/cn'
import type { CourseBulkResult } from '../../services/course-bulk-actions'
type CourseBulkActionResultProps = {
	result: CourseBulkResult | null
	error: string | null
	onClose: () => void
}

export const CourseBulkActionResult = ({
	result,
	error,
	onClose,
}: CourseBulkActionResultProps) => {
	if (!result && !error) return null

	const succeededCount = result?.succeeded.length ?? 0
	const failedCourses = result?.failed ?? []
	const failedCount = failedCourses.length

	const hasErrors = Boolean(error) || failedCount > 0

	const title = error
		? 'Не удалось завершить операцию'
		: failedCount === 0
		? 'Операция успешно выполнена'
		: succeededCount > 0
		? 'Операция выполнена частично'
		: 'Не удалось выполнить операцию'

	return (
		<div
			role={hasErrors ? 'alert' : 'status'}
			className={cn(
				'flex items-start justify-between gap-4 rounded-lg border bg-color_bg_white p-4',
				hasErrors
					? 'border-color_system_red'
					: 'border-color_system_success'
			)}
		>
			<div className='min-w-0 flex-1 space-y-2'>
				<h3
					className={cn(
						'body-medium',
						hasErrors
							? 'text-color_system_red'
							: 'text-color_system_success'
					)}
				>
					{title}
				</h3>

				{error && (
					<p className='supporting text-color_text_secondary'>{error}</p>
				)}

				{result && (
					<div className='flex flex-wrap gap-x-5 gap-y-1'>
						<span className='supporting text-color_system_success'>
							Успешно: {succeededCount}
						</span>

						{failedCount > 0 && (
							<span className='supporting text-color_system_red'>
								Не выполнено: {failedCount}
							</span>
						)}
					</div>
				)}

				{failedCount > 0 && (
					<div className='rounded-md bg-color_bg_gray p-3'>
						<p className='supporting font-medium'>
							Не удалось обработать следующие курсы:
						</p>

						<ul className='mt-2 max-h-40 list-inside list-disc space-y-1 overflow-y-auto'>
							{failedCourses.map((course) => (
								<li
									key={course.courseId}
									className='supporting break-words text-color_text_secondary'
								>
									{course.courseTitle}
								</li>
							))}
						</ul>
					</div>
				)}
			</div>

			<IconButton
				type='button'
				size='sm'
				ariaLabel='Закрыть результат операции'
				onClick={onClose}
				className='h-7 w-7 text-color_text_secondary'
			>
				<svg
					width='18'
					height='18'
					viewBox='0 0 24 24'
					fill='none'
					stroke='currentColor'
					strokeWidth='1.8'
					strokeLinecap='round'
					aria-hidden='true'
				>
					<path d='m6 6 12 12M18 6 6 18' />
				</svg>
			</IconButton>
		</div>
	)
}
