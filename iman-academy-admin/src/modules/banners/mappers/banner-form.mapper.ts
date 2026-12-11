import type { BannerFormValues } from '../schemas/banner.schema'
import type { Banner } from '../types/banner.types'

export const mapBannerToFormValues = (banner: Banner): BannerFormValues => ({
	title: banner.title,
	image: banner.imageUrl,
	linkUrl: banner.linkUrl ?? '',
	status: banner.status,
})
