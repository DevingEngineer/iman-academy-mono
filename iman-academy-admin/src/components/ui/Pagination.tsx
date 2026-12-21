'use client'

import { cn } from '@/src/lib/cn'
import { getVisiblePages } from '@/src/utils/pagination'
import { DoubleArrow } from '../icons/DoubleArrow'
import { SingleArrow } from '../icons/SingleArrow'

type PaginationProps = {
	page: number
	totalPages: number
	onPageChange: (page: number) => void
	disabled?: boolean
	className?: string
}

const BUTTON_STYLES =
	'flex h-10 w-10 shrink-0 items-center justify-center leading-[21px] transition-colors enabled:cursor-pointer enabled:hover:bg-color_bg_gray focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-color_brand_primary disabled:cursor-not-allowed disabled:opacity-40 w650:h-8 w650:w-8'

export const Pagination = ({
	page,
	totalPages,
	onPageChange,
	disabled = false,
	className,
}: PaginationProps) => {
	const pageCount = Math.max(1, totalPages)

	const currentPage = Math.min(Math.max(page, 1), pageCount)

	const pages = getVisiblePages(currentPage, pageCount)

	const isFirstPage = currentPage === 1
	const isLastPage = currentPage === pageCount

	const handlePageChange = (nextPage: number) => {
		if (
			disabled ||
			nextPage < 1 ||
			nextPage > pageCount ||
			nextPage === currentPage
		) {
			return
		}

		onPageChange(nextPage)
	}

	return (
		<nav
			aria-label='Пагинация'
			className={cn('max-w-full overflow-x-auto', className)}
		>
			<div className='inline-flex items-center border border-color_border_light'>
				<button
					type='button'
					aria-label='Первая страница'
					className={BUTTON_STYLES}
					disabled={disabled || isFirstPage}
					onClick={() => handlePageChange(1)}
				>
					<DoubleArrow className='rotate-180' />
				</button>

				<button
					type='button'
					aria-label='Предыдущая страница'
					className={BUTTON_STYLES}
					disabled={disabled || isFirstPage}
					onClick={() => handlePageChange(currentPage - 1)}
				>
					<SingleArrow className='rotate-180' />
				</button>

				{pages.map((item) => {
					const isCurrent = item === currentPage

					return (
						<button
							key={item}
							type='button'
							aria-label={`Страница ${item}`}
							aria-current={isCurrent ? 'page' : undefined}
							disabled={disabled}
							className={cn(
								BUTTON_STYLES,
								isCurrent &&
									'bg-color_brand_accent font-semibold text-color_text_primary enabled:hover:bg-color_brand_accent'
							)}
							onClick={() => handlePageChange(item)}
						>
							{item}
						</button>
					)
				})}

				<button
					type='button'
					aria-label='Следующая страница'
					className={BUTTON_STYLES}
					disabled={disabled || isLastPage}
					onClick={() => handlePageChange(currentPage + 1)}
				>
					<SingleArrow />
				</button>

				<button
					type='button'
					aria-label='Последняя страница'
					className={BUTTON_STYLES}
					disabled={disabled || isLastPage}
					onClick={() => handlePageChange(pageCount)}
				>
					<DoubleArrow />
				</button>
			</div>
		</nav>
	)
}
