import { FiltersBar } from '@/src/components/filters-bar/FiltersBar'
import { FiltersGroup } from '@/src/components/filters-bar/FiltersGroup'
import { FiltersSearch } from '@/src/components/filters-bar/FiltersSearch'
import { FiltersSelect } from '@/src/components/filters-bar/FiltersSelect'

export const ReviewsFilters = () => {
	return (
		<FiltersBar>
			<FiltersSearch
				placeholder='Поиск по студенту, курсу или отзыву'
				ariaLabel='Поиск отзывов'
				disabled
			/>

			<FiltersGroup>
				<FiltersSelect label='Все курсы' disabled />

				<FiltersSelect label='Все статусы' disabled />
			</FiltersGroup>
		</FiltersBar>
	)
}
