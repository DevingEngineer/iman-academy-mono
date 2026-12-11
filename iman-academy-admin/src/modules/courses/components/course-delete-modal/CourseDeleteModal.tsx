'use client'

import { ConfirmDialog } from '@/src/components/ui/ConfirmDialog'
import type { Course } from '@/src/modules/courses/types/course-types'

type CourseDeleteModalProps = {
	course?: Course | null
	courses?: readonly Course[]
	isDeleting: boolean
	onClose: () => void
	onConfirm: () => void
}

export const CourseDeleteModal = ({
	course,
	courses,
	isDeleting,
	onClose,
	onConfirm,
}: CourseDeleteModalProps) => {
	const coursesToDelete = courses ?? (course ? [course] : [])
	const count = coursesToDelete.length

	if (count === 0) return null

	const isBulkDelete = count > 1

	return (
		<ConfirmDialog
			isOpen={count > 0}
			title={isBulkDelete ? 'Удалить выбранные курсы?' : 'Удалить курс?'}
			confirmLabel={isBulkDelete ? `Удалить (${count})` : 'Да, удалить курс'}
			confirmColor='danger'
			processingLabel='Удаление...'
			isProcessing={isDeleting}
			onClose={onClose}
			onConfirm={onConfirm}
		>
			{isBulkDelete ? (
				<>
					<p className='supporting text-color_text_secondary'>
						Вы уверены, что хотите удалить выбранные курсы?
					</p>

					<div className='rounded-md border border-color_border_light bg-color_bg_gray p-3'>
						<p className='body-medium'>Выбрано: {count}</p>

						<ul className='mt-2 max-h-40 space-y-2 overflow-y-auto'>
							{coursesToDelete.map((item) => (
								<li
									key={item.id}
									className='supporting break-words text-color_text_primary'
								>
									{item.title}
								</li>
							))}
						</ul>
					</div>
				</>
			) : (
				<p className='supporting text-color_text_secondary'>
					Вы уверены, что хотите удалить курс{' '}
					<span className='font-semibold text-color_text_primary'>
						«{coursesToDelete[0].title}»
					</span>
					?
				</p>
			)}

			<p className='supporting text-color_system_red'>
				Связанные модули и уроки также могут быть удалены. Это действие
				нельзя отменить через интерфейс.
			</p>
		</ConfirmDialog>
	)
}
