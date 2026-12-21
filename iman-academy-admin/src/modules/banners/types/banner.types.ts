export const BANNER_STATUSES = ['draft', 'active', 'inactive'] as const

export type BannerStatus = (typeof BANNER_STATUSES)[number]

export type Banner = {
	id: string
	title: string
	imageUrl: string | null
	linkUrl: string | null
	status: BannerStatus
	createdAt: string
}
