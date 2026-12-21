import { Button } from '@/src/components/ui/Button'
import { Dialog } from '@/src/components/ui/Dialog'
import { InformationField } from '@/src/components/ui/InformationField'
import { UserIdentity } from '@/src/components/ui/UserIdentity'
import { formatDateTime } from '@/src/lib/format-date'
import type { Review } from '../../types/review.types'

type ReviewDetailsDialogProps = {
	review: Review | null
	onClose: () => void
}

export const ReviewDetailsDialog = ({
	review,
	onClose,
}: ReviewDetailsDialogProps) => {
	return (
		<Dialog
			isOpen={review !== null}
			title='Отзыв студента'
			onClose={onClose}
			className='max-w-lg'
			headerClassName='mb-5'
			footer={
				<Button type='button' onClick={onClose} autoFocus>
					Закрыть
				</Button>
			}
		>
			{review && (
				<div className='min-w-0 space-y-5'>
					<UserIdentity
						name={review.studentName}
						avatarUrl={review.studentAvatarUrl}
					/>

					<dl className='space-y-4'>
						<InformationField
							label='Курс'
							value={review.courseTitle || '—'}
						/>

						<InformationField
							label='Дата и время'
							value={formatDateTime(review.createdAt, '—')}
						/>

						<InformationField
							label='Отзыв'
							value={
								<p className='whitespace-pre-wrap break-words font-normal'>
									{review.content || '—'}
								</p>
							}
						/>
					</dl>
				</div>
			)}
		</Dialog>
	)
}
