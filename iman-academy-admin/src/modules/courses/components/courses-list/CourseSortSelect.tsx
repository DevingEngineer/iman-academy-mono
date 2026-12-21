'use client'

import { SortSelect, type SortOption } from '@/src/components/ui/SortSelect'

export type CourseSortOption = 'updated' | 'title' | 'price'

type CourseSortSelectProps = {
	value: CourseSortOption
	onChange: (value: CourseSortOption) => void
}

const SORT_OPTIONS = [
	{ value: 'updated', label: 'Сортировать по обновлению' },
	{ value: 'title', label: 'Сортировать по названию' },
	{ value: 'price', label: 'Сортировать по стоимости' },
] as const satisfies readonly SortOption<CourseSortOption>[]

export const CourseSortSelect = ({
	value,
	onChange,
}: CourseSortSelectProps) => {
	return (
		<SortSelect
			value={value}
			options={SORT_OPTIONS}
			onChange={onChange}
			ariaLabel='Сортировка курсов'
		/>
	)
}
