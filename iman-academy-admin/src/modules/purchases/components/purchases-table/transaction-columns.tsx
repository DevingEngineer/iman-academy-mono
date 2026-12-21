import type { DataTableColumn } from '@/src/components/data-table/DataTable'
import { EyeIcon } from '@/src/components/icons/EyeIcon'
import { IconButton } from '@/src/components/ui/IconButton'
import { StatusBadge } from '@/src/components/ui/StatusBadge'
import { UserIdentity } from '@/src/components/ui/UserIdentity'
import { formatDateTime } from '@/src/lib/format-date'
import { formatPrice } from '@/src/lib/format-price'
import { TRANSACTION_STATUS_CONFIG } from '../../consts/transaction-statuses'
import type { Transaction } from '../../types/transaction.types'

export const TRANSACTION_COLUMNS: readonly DataTableColumn<Transaction>[] = [
	{
		id: 'createdAt',
		header: 'Дата/время',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3',
		cell: (transaction) => (
			<div>
				<p className='supporting font-medium tabular-nums'>
					{formatDateTime(transaction.createdAt, '—')}
				</p>

				<p
					title={transaction.id}
					className='caption mt-1 max-w-[180px] truncate text-color_text_secondary'
				>
					{transaction.id}
				</p>
			</div>
		),
	},

	{
		id: 'student',
		header: 'Пользователь',
		headerClassName: 'min-w-[220px] py-3',
		cellClassName: 'py-3',
		cell: (transaction) => (
			<UserIdentity
				name={transaction.studentName}
				email={transaction.studentEmail}
				avatarUrl={transaction.studentAvatarUrl}
			/>
		),
	},

	{
		id: 'course',
		header: 'Курс',
		headerClassName: 'min-w-[180px] py-3',
		cellClassName: 'py-3',
		cell: (transaction) => transaction.courseTitle || '—',
	},
	{
		id: 'amount',
		header: 'Сумма',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3 tabular-nums',
		cell: (transaction) => (
			<span className='font-medium'>
				{formatPrice(transaction.amount, transaction.currency, 2)}
			</span>
		),
	},
	{
		id: 'paymentMethod',
		header: 'Метод оплаты',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3',
		cell: (transaction) => transaction.paymentMethod || '—',
	},
	{
		id: 'status',
		header: 'Статус',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3',
		cell: (transaction) => {
			const status =
				TRANSACTION_STATUS_CONFIG[transaction.status] ??
				TRANSACTION_STATUS_CONFIG.unknown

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
		cell: (transaction) => (
			<IconButton
				href={`/purchases/${encodeURIComponent(transaction.id)}`}
				title='Детали платежа'
				ariaLabel={`Просмотреть детали платежа ${transaction.id}`}
			>
				<EyeIcon />
			</IconButton>
		),
	},
]
