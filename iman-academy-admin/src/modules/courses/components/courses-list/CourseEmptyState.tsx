'use client'

import { PlusIcon } from '@/src/components/icons/PlusIcon'
import { SearchIcon } from '@/src/components/icons/SearchIcon'
import { Button } from '@/src/components/ui/Button'
import {
	buttonBaseStyles,
	buttonColors,
	buttonSizes,
	buttonVariants,
} from '@/src/consts/button'
import { cn } from '@/src/lib/cn'
import Link from 'next/link'

type CourseEmptyStateProps = {
	hasCourses: boolean
	onResetFilters: () => void
}

export const CourseEmptyState = ({
	hasCourses,
	onResetFilters,
}: CourseEmptyStateProps) => {
	const title = hasCourses ? 'Ничего не найдено' : 'Курсов пока нет'

	const description = hasCourses
		? 'Попробуйте изменить поисковый запрос или сбросить активные фильтры.'
		: 'Создайте первый курс, чтобы начать наполнение материалами и уроками.'

	return (
		<div className='flex flex-col items-center px-4 py-10 text-center w650:py-8'>
			<div className='flex h-12 w-12 items-center justify-center rounded-lg bg-color_bg_gray text-color_text_secondary'>
				<SearchIcon className='h-6 w-6' />
			</div>

			<h3 className='body-medium mt-3 text-color_text_primary'>{title}</h3>

			<p className='supporting mt-1 max-w-[400px] text-color_text_secondary'>
				{description}
			</p>

			<div className='mt-4'>
				{hasCourses ? (
					<Button
						type='button'
						variant='outlined'
						onClick={onResetFilters}
					>
						Сбросить фильтры
					</Button>
				) : (
					<Link
						href='/courses/create'
						className={cn(
							buttonBaseStyles,
							buttonSizes.md,
							buttonVariants.contained,
							buttonColors.primary.contained
						)}
					>
						<PlusIcon className='h-5 w-5' />

						<span>Создать первый курс</span>
					</Link>
				)}
			</div>
		</div>
	)
}
