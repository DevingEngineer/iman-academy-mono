'use client'

import { DataTable } from '@/src/components/data-table/DataTable'
import { SortSelect, type SortOption } from '@/src/components/ui/SortSelect'
import type { Student } from '../../types/student.types'
import { StudentsFilters } from '../students-filters/StudentsFilters'
import { STUDENT_COLUMNS } from '../students-table/student-columns'

const SORT_OPTIONS = [
	{ value: 'newest', label: 'Сначала новые' },
	{ value: 'oldest', label: 'Сначала старые' },
	{ value: 'name-asc', label: 'По имени: А–Я' },
	{ value: 'name-desc', label: 'По имени: Я–А' },
] as const satisfies readonly SortOption<string>[]

export const Students = () => {
	return (
		<div className='min-w-0 space-y-5'>
			<StudentsFilters />

			<DataTable<Student>
				data={[]}
				columns={STUDENT_COLUMNS}
				getRowKey={(student) => student.userId}
				tableClassName='min-w-[650px]'
				toolbar={
					<>
						<h2 className='headline-table'>Все студенты</h2>

						<SortSelect
							value='newest'
							options={SORT_OPTIONS}
							onChange={() => {}}
							ariaLabel='Сортировка студентов'
							disabled
						/>
					</>
				}
				emptyState={
					<p className='supporting px-4 py-10 text-center text-color_text_secondary'>
						Данные о студентах пока недоступны
					</p>
				}
			/>
		</div>
	)
}
