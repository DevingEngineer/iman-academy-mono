import type { StatusBadgeVariant } from '@/src/components/ui/StatusBadge'
import type { ContentStatus } from '../types/course-types'

export const COURSE_STATUS_CONFIG = {
	published: {
		label: 'Опубликован',
		variant: 'success',
	},
	draft: {
		label: 'Черновик',
		variant: 'neutral',
	},
	archived: {
		label: 'Архив',
		variant: 'warning',
	},
} as const satisfies Record<
	ContentStatus,
	{
		label: string
		variant: StatusBadgeVariant
	}
>
