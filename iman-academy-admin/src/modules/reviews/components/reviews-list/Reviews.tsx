'use client'

import { DataTable } from '@/src/components/data-table/DataTable'
import { SortSelect, type SortOption } from '@/src/components/ui/SortSelect'
import { useState } from 'react'
import type { Review } from '../../types/review.types'
import { ReviewDetailsDialog } from '../review-details/ReviewDetailsDialog'
import { ReviewsFilters } from '../reviews-filters/ReviewsFilters'
import { getReviewColumns } from '../reviews-table/review-columns'

const SORT_OPTIONS = [
	{ value: 'newest', label: 'Сначала новые' },
	{ value: 'oldest', label: 'Сначала старые' },
] as const satisfies readonly SortOption<string>[]

export const Reviews = () => {
	const [selectedReview, setSelectedReview] = useState<Review | null>(null)

	const handleViewClick = (review: Review) => {
		setSelectedReview(review)
	}

	const handleClose = () => {
		setSelectedReview(null)
	}

	const columns = getReviewColumns({
		onViewClick: handleViewClick,
	})

	return (
		<div className='min-w-0 space-y-5'>
			<ReviewsFilters />

			<DataTable<Review>
				data={[]}
				columns={columns}
				getRowKey={(review) => review.id}
				tableClassName='min-w-[1000px]'
				toolbar={
					<>
						<h2 className='headline-table'>Все отзывы</h2>

						<SortSelect
							value='newest'
							options={SORT_OPTIONS}
							onChange={() => {}}
							ariaLabel='Сортировка отзывов'
							disabled
						/>
					</>
				}
				emptyState={
					<p className='supporting px-4 py-10 text-center text-color_text_secondary'>
						Данные об отзывах пока недоступны
					</p>
				}
			/>

			<ReviewDetailsDialog review={selectedReview} onClose={handleClose} />
		</div>
	)
}
