import type { StatusBadgeVariant } from '@/src/components/ui/StatusBadge'
import type { BannerStatus } from '../types/banner.types'

export const BANNER_STATUS_CONFIG = {
	draft: {
		label: 'Черновик',
		variant: 'neutral',
	},
	active: {
		label: 'Активен',
		variant: 'success',
	},
	inactive: {
		label: 'Неактивен',
		variant: 'warning',
	},
} as const satisfies Record<
	BannerStatus,
	{
		label: string
		variant: StatusBadgeVariant
	}
>
