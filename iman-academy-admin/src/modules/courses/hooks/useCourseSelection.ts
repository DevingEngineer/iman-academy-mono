import type { Course, EntityId } from '@/src/modules/courses/types/course-types'
import { useState } from 'react'

export const useCourseSelection = (courses: readonly Course[]) => {
	const [selectedIds, setSelectedIds] = useState<Set<EntityId>>(
		() => new Set()
	)

	const selectedCourses = courses.filter((course) =>
		selectedIds.has(course.id)
	)

	const selectedCount = selectedCourses.length

	const isAllSelected = courses.length > 0 && selectedCount === courses.length

	const isIndeterminate = selectedCount > 0 && !isAllSelected

	const isSelected = (courseId: EntityId) => selectedIds.has(courseId)

	const toggleCourse = (courseId: EntityId, checked: boolean) => {
		setSelectedIds((previous) => {
			const next = new Set(previous)

			if (checked) {
				next.add(courseId)
			} else {
				next.delete(courseId)
			}

			return next
		})
	}

	const toggleAll = (checked: boolean) => {
		setSelectedIds(
			checked ? new Set(courses.map((course) => course.id)) : new Set()
		)
	}

	const clearSelection = () => {
		setSelectedIds(new Set())
	}

	return {
		selectedCourses,
		selectedCount,
		isAllSelected,
		isIndeterminate,
		isSelected,
		toggleCourse,
		toggleAll,
		clearSelection,
	}
}
