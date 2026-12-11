import { BackLink } from '@/src/components/ui/BackLink'
import { PageHeader } from '@/src/components/ui/PageHeader'
import type { ReactNode } from 'react'

type BannerFormLayoutProps = {
	title: string
	description: string
	submitError?: string | null
	children: ReactNode
}

export const BannerFormLayout = ({
	title,
	description,
	submitError,
	children,
}: BannerFormLayoutProps) => {
	return (
		<>
			<div className='mb-5'>
				<BackLink href='/banners' label='Все баннеры' />
			</div>

			<PageHeader title={title} description={description} />

			<div className='min-w-0 space-y-5'>
				{children}

				{submitError && (
					<p role='alert' className='supporting text-color_system_red'>
						{submitError}
					</p>
				)}
			</div>
		</>
	)
}
