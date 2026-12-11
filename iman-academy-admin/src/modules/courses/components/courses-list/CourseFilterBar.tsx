'use client'

import { FiltersBar } from '@/src/components/filters-bar/FiltersBar'
import { FiltersGroup } from '@/src/components/filters-bar/FiltersGroup'
import { FiltersSearch } from '@/src/components/filters-bar/FiltersSearch'
import { FiltersSelect } from '@/src/components/filters-bar/FiltersSelect'
import type { ReactNode } from 'react'
import {
	COURSE_CATEGORY_OPTIONS,
	type CourseCategory,
} from '../../consts/course-categories'
import { COURSE_LANGUAGE_OPTIONS } from '../../consts/course-languages'
import { COURSE_LEVEL_OPTIONS } from '../../consts/course-levels'
import type { CourseLevel } from '../../types/course-types'

type CourseFilterBarProps = {
	searchQuery: string
	onSearchQueryChange: (query: string) => void
	levelFilter: 'all' | CourseLevel
	onLevelFilterChange: (level: 'all' | CourseLevel) => void
	languageFilter?: string
	onLanguageFilterChange?: (language: string) => void
	categoryFilter?: 'all' | CourseCategory
	onCategoryFilterChange?: (category: 'all' | CourseCategory) => void
	statusControl?: ReactNode
}

export const CourseFilterBar = ({
	searchQuery,
	onSearchQueryChange,
	levelFilter,
	onLevelFilterChange,
	languageFilter = 'all',
	onLanguageFilterChange,
	categoryFilter = 'all',
	onCategoryFilterChange,
	statusControl,
}: CourseFilterBarProps) => {
	const handleLevelChange = (value: string) => {
		if (value === 'all') {
			onLevelFilterChange('all')
			return
		}

		const option = COURSE_LEVEL_OPTIONS.find((item) => item.value === value)

		if (option) {
			onLevelFilterChange(option.value)
		}
	}

	const handleCategoryChange = (value: string) => {
		if (value === 'all') {
			onCategoryFilterChange?.('all')
			return
		}

		const option = COURSE_CATEGORY_OPTIONS.find(
			(item) => item.value === value
		)

		if (option) {
			onCategoryFilterChange?.(option.value)
		}
	}

	return (
		<FiltersBar>
			<FiltersSearch
				value={searchQuery}
				onChange={onSearchQueryChange}
				placeholder='Поиск курсов...'
				ariaLabel='Поиск курсов'
			/>

			<FiltersGroup>
				<FiltersSelect
					label='Все категории'
					value={categoryFilter}
					options={COURSE_CATEGORY_OPTIONS}
					onChange={handleCategoryChange}
					disabled={!onCategoryFilterChange}
				/>

				<FiltersSelect
					label='Все уровни'
					value={levelFilter}
					options={COURSE_LEVEL_OPTIONS}
					onChange={handleLevelChange}
				/>

				<FiltersSelect
					label='Все языки'
					value={languageFilter}
					options={COURSE_LANGUAGE_OPTIONS}
					onChange={onLanguageFilterChange}
					disabled={!onLanguageFilterChange}
				/>

				{statusControl}
			</FiltersGroup>
		</FiltersBar>
	)
}
