import { FiltersBar } from '@/src/components/filters-bar/FiltersBar'
import { FiltersGroup } from '@/src/components/filters-bar/FiltersGroup'
import { FiltersSearch } from '@/src/components/filters-bar/FiltersSearch'
import { FiltersSelect } from '@/src/components/filters-bar/FiltersSelect'

export const PurchasesFilters = () => {
	return (
		<FiltersBar>
			<FiltersSearch
				placeholder='Поиск по имени, email или ID'
				ariaLabel='Поиск транзакций'
				disabled
			/>

			<FiltersGroup>
				<FiltersSelect label='Все курсы' disabled />

				<FiltersSelect label='Метод оплаты' disabled />

				<FiltersSelect label='Период' disabled />

				<FiltersSelect label='Все статусы' disabled />
			</FiltersGroup>
		</FiltersBar>
	)
}
