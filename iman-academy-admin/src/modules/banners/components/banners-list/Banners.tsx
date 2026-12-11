'use client'

import { DataTable } from '@/src/components/data-table/DataTable'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import type { Banner } from '../../types/banner.types'
import { BannerDeleteDialog } from '../banner-delete-dialog/BannerDeleteDialog'
import { getBannerColumns } from '../banners-table/banner-columns'

export const Banners = () => {
	const router = useRouter()

	const [bannerToDelete, setBannerToDelete] = useState<Banner | null>(null)

	const [deleteError, setDeleteError] = useState<string | null>(null)

	const handleEditClick = (banner: Banner) => {
		router.push(`/banners/${encodeURIComponent(banner.id)}/edit`)
	}

	const handleDeleteClick = (banner: Banner) => {
		setDeleteError(null)
		setBannerToDelete(banner)
	}

	const handleDeleteClose = () => {
		setBannerToDelete(null)
	}

	const handleDeleteConfirm = () => {
		if (!bannerToDelete) return

		setDeleteError('Удаление баннеров пока недоступно. API не подключён.')

		setBannerToDelete(null)
	}

	const columns = getBannerColumns({
		onEditClick: handleEditClick,
		onStatusChange: () => {},
		onDeleteClick: handleDeleteClick,
	})

	return (
		<div className='min-w-0 space-y-5'>
			{deleteError && (
				<p role='alert' className='supporting text-color_system_red'>
					{deleteError}
				</p>
			)}

			<DataTable<Banner>
				data={[]}
				columns={columns}
				getRowKey={(banner) => banner.id}
				tableClassName='min-w-[750px]'
				toolbar={<h2 className='headline-table'>Все баннеры</h2>}
				emptyState={
					<p className='supporting px-4 py-10 text-center text-color_text_secondary'>
						Данные о баннерах пока недоступны
					</p>
				}
			/>

			<BannerDeleteDialog
				banner={bannerToDelete}
				isDeleting={false}
				onClose={handleDeleteClose}
				onConfirm={handleDeleteConfirm}
			/>
		</div>
	)
}
