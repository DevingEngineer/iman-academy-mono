import type { DataTableColumn } from '@/src/components/data-table/DataTable'
import { EyeIcon } from '@/src/components/icons/EyeIcon'
import { IconButton } from '@/src/components/ui/IconButton'
import { StatusBadge } from '@/src/components/ui/StatusBadge'
import { UserIdentity } from '@/src/components/ui/UserIdentity'
import { formatDateTime } from '@/src/lib/format-date'
import type { Review } from '../../types/review.types'

type ReviewColumnsOptions = {
	onViewClick: (review: Review) => void
}

export const getReviewColumns = ({
	onViewClick,
}: ReviewColumnsOptions): DataTableColumn<Review>[] => [
	{
		id: 'student',
		header: 'Студент',
		headerClassName: 'min-w-[200px] py-3',
		cellClassName: 'py-3',
		cell: (review) => (
			<UserIdentity
				name={review.studentName}
				avatarUrl={review.studentAvatarUrl}
			/>
		),
	},
	{
		id: 'course',
		header: 'Курс',
		headerClassName: 'min-w-[180px] py-3',
		cellClassName: 'py-3',
		cell: (review) => review.courseTitle || '—',
	},
	{
		id: 'content',
		header: 'Отзыв',
		headerClassName: 'min-w-[240px] py-3',
		cellClassName: 'py-3',
		cell: (review) => (
			<p className='supporting line-clamp-2 max-w-[320px] break-words'>
				{review.content || '—'}
			</p>
		),
	},
	{
		id: 'createdAt',
		header: 'Дата/время',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3 tabular-nums',
		cell: (review) => formatDateTime(review.createdAt, '—'),
	},
	{
		id: 'status',
		header: 'Статус',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3',
		cell: (review) => (
			<StatusBadge variant={review.isRead ? 'neutral' : 'info'}>
				{review.isRead ? 'Прочитан' : 'Не прочитан'}
			</StatusBadge>
		),
	},
	{
		id: 'actions',
		header: 'Действия',
		headerClassName: 'py-3',
		cellClassName: 'py-3',
		cell: (review) => (
			<IconButton
				title='Просмотреть отзыв'
				ariaLabel={`Просмотреть отзыв студента ${review.studentName}`}
				onClick={() => onViewClick(review)}
			>
				<EyeIcon />
			</IconButton>
		),
	},
]
