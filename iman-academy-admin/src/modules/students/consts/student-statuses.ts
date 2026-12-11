import type { StatusBadgeVariant } from '@/src/components/ui/StatusBadge'
import type { StudentStatus } from '../types/student.types'

export const STUDENT_STATUS_CONFIG = {
	active: {
		label: 'Активен',
		variant: 'success',
	},
	blocked: {
		label: 'Заблокирован',
		variant: 'neutral',
	},
	unknown: {
		label: 'Неизвестно',
		variant: 'neutral',
	},
} as const satisfies Record<
	StudentStatus,
	{
		label: string
		variant: StatusBadgeVariant
	}
>
