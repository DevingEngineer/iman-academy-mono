'use client'

import { Pagination } from '@/src/components/ui/Pagination'

type CoursePaginationProps = {
	page: number
	pageSize: number
	totalItems: number
	onPageChange: (page: number) => void
}

export const CoursePagination = ({
	page,
	pageSize,
	totalItems,
	onPageChange,
}: CoursePaginationProps) => {
	const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))

	const currentPage = Math.min(Math.max(page, 1), totalPages)

	const firstItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1

	const lastItem = Math.min(currentPage * pageSize, totalItems)

	return (
		<div className='flex flex-wrap items-center justify-between gap-3 w650:flex-col w650:items-center'>
			<p className='supporting tabular-nums text-color_text_secondary'>
				Показано {firstItem}–{lastItem} из {totalItems}
			</p>

			{totalPages > 1 && (
				<Pagination
					page={currentPage}
					totalPages={totalPages}
					onPageChange={onPageChange}
				/>
			)}
		</div>
	)
}
