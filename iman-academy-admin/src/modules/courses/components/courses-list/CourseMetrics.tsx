'use client'

import { FiltersSelect } from '@/src/components/filters-bar/FiltersSelect'
import type { ContentStatus } from '@/src/modules/courses/types/course-types'

type CourseStatusFilter = 'all' | ContentStatus

type CourseMetricsProps = {
	stats: {
		total: number
		published: number
		drafts: number
		archived: number
	}
	statusFilter: CourseStatusFilter
	onStatusFilterChange: (status: CourseStatusFilter) => void
}

type StatusOption = {
	value: CourseStatusFilter
	label: string
}

export const CourseMetrics = ({
	stats,
	statusFilter,
	onStatusFilterChange,
}: CourseMetricsProps) => {
	const options: StatusOption[] = [
		{
			value: 'all',
			label: `Все статусы (${stats.total})`,
		},
		{
			value: 'published',
			label: `Опубликовано (${stats.published})`,
		},
		{
			value: 'draft',
			label: `Черновики (${stats.drafts})`,
		},
		{
			value: 'archived',
			label: `В архиве (${stats.archived})`,
		},
	]

	const handleChange = (value: string) => {
		const option = options.find((item) => item.value === value)

		if (option) {
			onStatusFilterChange(option.value)
		}
	}

	return (
		<FiltersSelect
			label={`Все статусы (${stats.total})`}
			value={statusFilter}
			options={options}
			onChange={handleChange}
		/>
	)
}
