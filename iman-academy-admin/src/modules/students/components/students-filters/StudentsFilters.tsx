import { FiltersBar } from '@/src/components/filters-bar/FiltersBar'
import { FiltersGroup } from '@/src/components/filters-bar/FiltersGroup'
import { FiltersSearch } from '@/src/components/filters-bar/FiltersSearch'
import { FiltersSelect } from '@/src/components/filters-bar/FiltersSelect'

export const StudentsFilters = () => {
	return (
		<FiltersBar>
			<FiltersSearch
				placeholder='Поиск по имени или email'
				ariaLabel='Поиск студентов'
				disabled
			/>

			<FiltersGroup>
				<FiltersSelect label='Все курсы' disabled />

				<FiltersSelect label='Все статусы' disabled />
			</FiltersGroup>
		</FiltersBar>
	)
}
