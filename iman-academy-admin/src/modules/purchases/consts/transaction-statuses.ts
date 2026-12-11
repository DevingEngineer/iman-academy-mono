import type { StatusBadgeVariant } from '@/src/components/ui/StatusBadge'
import type { TransactionStatus } from '../types/transaction.types'

export const TRANSACTION_STATUS_CONFIG = {
	pending: {
		label: 'Ожидает',
		variant: 'warning',
	},
	succeeded: {
		label: 'Успешно',
		variant: 'success',
	},
	failed: {
		label: 'Ошибка',
		variant: 'danger',
	},
	cancelled: {
		label: 'Отменено',
		variant: 'neutral',
	},
	refunded: {
		label: 'Возврат',
		variant: 'neutral',
	},
	unknown: {
		label: 'Неизвестно',
		variant: 'neutral',
	},
} as const satisfies Record<
	TransactionStatus,
	{
		label: string
		variant: StatusBadgeVariant
	}
>
