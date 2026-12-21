'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { mapBannerToFormValues } from '../../mappers/banner-form.mapper'
import type { Banner } from '../../types/banner.types'
import { BannerForm } from '../banner-form/BannerForm'
import { BannerFormLayout } from '../banner-form/BannerFormLayout'

type BannerEditProps = {
	banner: Banner
}

export const BannerEdit = ({ banner }: BannerEditProps) => {
	const router = useRouter()
	const [submitError, setSubmitError] = useState<string | null>(null)

	const handleCancel = () => {
		router.push('/banners')
	}

	const handleSubmit = () => {
		setSubmitError(
			'Редактирование баннеров пока недоступно. API не подключён.'
		)
	}

	return (
		<BannerFormLayout
			title='Редактирование баннера'
			description='Измените информацию и изображение баннера.'
			submitError={submitError}
		>
			<BannerForm
				key={banner.id}
				initialValues={mapBannerToFormValues(banner)}
				onSubmit={handleSubmit}
				onCancel={handleCancel}
			/>
		</BannerFormLayout>
	)
}
