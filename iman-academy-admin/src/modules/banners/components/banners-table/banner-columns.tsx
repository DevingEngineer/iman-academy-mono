import type { DataTableColumn } from '@/src/components/data-table/DataTable'
import { RowActions } from '@/src/components/data-table/RowActions'
import { StatusBadge } from '@/src/components/ui/StatusBadge'
import { formatDate } from '@/src/lib/format-date'
import { BANNER_STATUS_CONFIG } from '../../consts/banner-statuses'
import type { Banner } from '../../types/banner.types'

type BannerColumnsOptions = {
	onEditClick: (banner: Banner) => void
	onStatusChange: (banner: Banner) => void
	onDeleteClick: (banner: Banner) => void
}

export const getBannerColumns = ({
	onEditClick,
	onStatusChange,
	onDeleteClick,
}: BannerColumnsOptions): DataTableColumn<Banner>[] => [
	{
		id: 'image',
		header: 'Изображение',
		headerClassName: 'py-3',
		cellClassName: 'py-3',
		cell: (banner) =>
			banner.imageUrl ? (
				// eslint-disable-next-line @next/next/no-img-element
				<img
					src={banner.imageUrl}
					alt={banner.title}
					loading='lazy'
					className='aspect-video w-24 rounded-md border border-color_border_light object-contain'
				/>
			) : (
				<div className='caption flex aspect-video w-24 items-center justify-center rounded-md border border-color_border_light bg-color_bg_gray text-color_text_secondary'>
					Нет фото
				</div>
			),
	},
	{
		id: 'title',
		header: 'Название',
		headerClassName: 'min-w-[220px] py-3',
		cellClassName: 'py-3',
		cell: (banner) => (
			<span className='supporting line-clamp-2 font-medium'>
				{banner.title}
			</span>
		),
	},
	{
		id: 'status',
		header: 'Статус',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3',
		cell: (banner) => {
			const status = BANNER_STATUS_CONFIG[banner.status]

			return (
				<StatusBadge variant={status.variant}>{status.label}</StatusBadge>
			)
		},
	},
	{
		id: 'createdAt',
		header: 'Дата создания',
		headerClassName: 'py-3',
		cellClassName: 'whitespace-nowrap py-3 tabular-nums',
		cell: (banner) => formatDate(banner.createdAt, '—'),
	},
	{
		id: 'actions',
		header: 'Действия',
		headerClassName: 'py-3',
		cellClassName: 'py-3',
		cell: (banner) => (
			<RowActions
				actions={[]}
				menuLabel={`Действия: ${banner.title}`}
				menuItems={[
					{
						id: 'edit',
						label: 'Редактировать',
						onClick: () => onEditClick(banner),
					},
					{
						id: 'change-status',
						label:
							banner.status === 'active'
								? 'Скрыть'
								: banner.status === 'draft'
								? 'Опубликовать'
								: 'Активировать',
						disabled: banner.status !== 'active' && !banner.imageUrl,
						onClick: () => onStatusChange(banner),
					},
					{
						id: 'delete',
						label: 'Удалить',
						color: 'danger',
						onClick: () => onDeleteClick(banner),
					},
				]}
			/>
		),
	},
]
