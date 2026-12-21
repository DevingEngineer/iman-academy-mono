'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { BannerForm } from '../banner-form/BannerForm'
import { BannerFormLayout } from '../banner-form/BannerFormLayout'

export const BannerCreate = () => {
	const router = useRouter()
	const [submitError, setSubmitError] = useState<string | null>(null)

	const handleCancel = () => {
		router.push('/banners')
	}

	const handleSubmit = () => {
		setSubmitError('Сохранение баннеров пока недоступно. API не подключён.')
	}

	return (
		<BannerFormLayout
			title='Создание баннера'
			description='Добавьте новый баннер для мобильного приложения.'
			submitError={submitError}
		>
			<BannerForm onSubmit={handleSubmit} onCancel={handleCancel} />
		</BannerFormLayout>
	)
}
