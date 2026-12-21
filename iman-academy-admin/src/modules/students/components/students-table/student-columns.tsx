import type { DataTableColumn } from '@/src/components/data-table/DataTable'
import { EyeIcon } from '@/src/components/icons/EyeIcon'
import { IconButton } from '@/src/components/ui/IconButton'
import { StatusBadge } from '@/src/components/ui/StatusBadge'
import { UserIdentity } from '@/src/components/ui/UserIdentity'
import { formatDate } from '@/src/lib/format-date'
import { STUDENT_STATUS_CONFIG } from '../../consts/student-statuses'
import type { Student } from '../../types/student.types'

export const STUDENT_COLUMNS: readonly DataTableColumn<Student>[] = [
	{
		id: 'student',
		header: 'Студент',
		headerClassName: 'min-w-[220px] py-3',
		cellClassName: 'py-3',
		cell: (student) => (
			<UserIdentity
				name={student.fullName}
				email={student.email}
				avatarUrl={student.avatarUrl}
			/>
		),
	},

	{
		id: 'coursesCount',
		header: 'Курсы',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3 tabular-nums',
		cell: (student) => student.coursesCount ?? '—',
	},
	{
		id: 'createdAt',
		header: 'Дата регистрации',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3',
		cell: (student) => formatDate(student.createdAt, '—'),
	},
	{
		id: 'status',
		header: 'Статус',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3',
		cell: (student) => {
			const status =
				STUDENT_STATUS_CONFIG[student.status ?? 'unknown'] ??
				STUDENT_STATUS_CONFIG.unknown

			return (
				<StatusBadge variant={status.variant}>{status.label}</StatusBadge>
			)
		},
	},

	{
		id: 'actions',
		header: 'Действия',
		headerClassName: 'py-3',
		cellClassName: 'py-3',
		cell: (student) => (
			<IconButton
				href={`/students/${student.userId}`}
				title='Профиль студента'
				ariaLabel={`Просмотреть профиль студента ${student.userId}`}
			>
				<EyeIcon />
			</IconButton>
		),
	},
]
