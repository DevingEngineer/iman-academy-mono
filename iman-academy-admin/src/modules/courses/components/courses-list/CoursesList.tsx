'use client'

import { DataTable } from '@/src/components/data-table/DataTable'
import { PlusIcon } from '@/src/components/icons/PlusIcon'
import { PageHeader } from '@/src/components/ui/PageHeader'
import { useMemo, useState } from 'react'
import type { CourseCategory } from '../../consts/course-categories'
import { useCourseSelection } from '../../hooks/useCourseSelection'
import { MOCK_COURSES, type MockCourse } from '../../mocks/courses.mock'
import type {
	CourseBulkAction,
	CourseBulkResult,
} from '../../services/course-bulk-actions'
import type {
	ContentStatus,
	Course,
	CourseLevel,
} from '../../types/course-types'
import { CourseDeleteModal } from '../course-delete-modal/CourseDeleteModal'
import { CourseBulkActionResult } from './CourseBulkActionResult'
import { CourseBulkActions } from './CourseBulkActions'
import { CourseEmptyState } from './CourseEmptyState'
import { CourseFilterBar } from './CourseFilterBar'
import { CourseMetrics } from './CourseMetrics'
import { CoursePagination } from './CoursePagination'
import { CourseSortSelect, type CourseSortOption } from './CourseSortSelect'
import { getCourseColumns } from './course-columns'
import { LinkButton } from '@/src/components/ui/LinkButton'

const PAGE_SIZE = 10

export const CoursesList = () => {
	const [courses, setCourses] = useState<MockCourse[]>(() => [...MOCK_COURSES])

	const [searchQuery, setSearchQuery] = useState('')
	const [statusFilter, setStatusFilter] = useState<'all' | ContentStatus>(
		'all'
	)
	const [levelFilter, setLevelFilter] = useState<'all' | CourseLevel>('all')
	const [categoryFilter, setCategoryFilter] = useState<'all' | CourseCategory>(
		'all'
	)
	const [languageFilter, setLanguageFilter] = useState('all')
	const [sortBy, setSortBy] = useState<CourseSortOption>('updated')
	const [page, setPage] = useState(1)

	const [coursesToDelete, setCoursesToDelete] = useState<Course[]>([])
	const [result, setResult] = useState<CourseBulkResult | null>(null)

	const stats = useMemo(() => {
		const total = courses.length
		const published = courses.filter(
			(course) => course.status === 'published'
		).length
		const drafts = courses.filter(
			(course) => course.status === 'draft'
		).length
		const archived = courses.filter(
			(course) => course.status === 'archived'
		).length

		return { total, published, drafts, archived }
	}, [courses])

	const filteredCourses = useMemo(() => {
		const query = searchQuery.toLowerCase().trim()

		return courses
			.filter((course) => {
				if (query) {
					const titleMatch = course.title.toLowerCase().includes(query)
					const slugMatch = course.slug.toLowerCase().includes(query)
					const descriptionMatch = (course.description ?? '')
						.toLowerCase()
						.includes(query)
					const tagsMatch = course.tags?.some((tag) =>
						tag.toLowerCase().includes(query)
					)

					if (
						!titleMatch &&
						!slugMatch &&
						!descriptionMatch &&
						!tagsMatch
					) {
						return false
					}
				}

				if (statusFilter !== 'all' && course.status !== statusFilter) {
					return false
				}

				if (levelFilter !== 'all' && course.level !== levelFilter) {
					return false
				}

				if (
					categoryFilter !== 'all' &&
					course.category !== categoryFilter
				) {
					return false
				}

				if (
					languageFilter !== 'all' &&
					course.language !== languageFilter
				) {
					return false
				}

				return true
			})
			.sort((a, b) => {
				if (sortBy === 'title') {
					return a.title.localeCompare(b.title)
				}

				if (sortBy === 'price') {
					return (a.price ?? 0) - (b.price ?? 0)
				}

				const dateA = new Date(a.updatedAt || a.createdAt || 0).getTime()
				const dateB = new Date(b.updatedAt || b.createdAt || 0).getTime()

				return dateB - dateA
			})
	}, [
		courses,
		searchQuery,
		statusFilter,
		levelFilter,
		categoryFilter,
		languageFilter,
		sortBy,
	])

	const totalPages = Math.max(1, Math.ceil(filteredCourses.length / PAGE_SIZE))

	const currentPage = Math.min(page, totalPages)

	const paginatedCourses = useMemo(() => {
		const startIndex = (currentPage - 1) * PAGE_SIZE

		return filteredCourses.slice(startIndex, startIndex + PAGE_SIZE)
	}, [filteredCourses, currentPage])

	const {
		selectedCourses,
		selectedCount,
		isAllSelected,
		isIndeterminate,
		isSelected,
		toggleCourse,
		toggleAll,
		clearSelection,
	} = useCourseSelection(paginatedCourses)

	const isDeleteModalOpen = coursesToDelete.length > 0

	const clearResult = () => {
		setResult(null)
	}

	const resetPageAndSelection = () => {
		clearSelection()
		setPage(1)
	}

	const handleBulkStatusChange = (
		action: Exclude<CourseBulkAction, 'delete'>
	) => {
		if (isDeleteModalOpen || selectedCount === 0) return

		const selectedIds = new Set(selectedCourses.map((course) => course.id))

		const nextStatus: ContentStatus =
			action === 'publish' ? 'published' : 'archived'

		const updatedAt = new Date().toISOString()

		setCourses((previous) =>
			previous.map((course) =>
				selectedIds.has(course.id) && course.status !== nextStatus
					? {
							...course,
							status: nextStatus,
							updatedAt,
					  }
					: course
			)
		)

		setResult({
			succeeded: Array.from(selectedIds),
			failed: [],
		})

		clearSelection()
	}

	const handleDeleteRequest = (targetCourses: Course[]) => {
		if (isDeleteModalOpen || targetCourses.length === 0) return

		clearResult()
		setCoursesToDelete(targetCourses)
	}

	const handleDeleteClose = () => {
		setCoursesToDelete([])
	}

	const handleDeleteConfirm = () => {
		if (coursesToDelete.length === 0) return

		const deletedIds = new Set(coursesToDelete.map((course) => course.id))

		setCourses((previous) =>
			previous.filter((course) => !deletedIds.has(course.id))
		)

		setResult({
			succeeded: Array.from(deletedIds),
			failed: [],
		})

		clearSelection()
		setPage(currentPage)
		setCoursesToDelete([])
	}

	const handleSearchChange = (query: string) => {
		if (isDeleteModalOpen) return

		resetPageAndSelection()
		setSearchQuery(query)
	}

	const handleLevelFilterChange = (level: 'all' | CourseLevel) => {
		if (isDeleteModalOpen) return

		resetPageAndSelection()
		setLevelFilter(level)
	}

	const handleStatusFilterChange = (status: 'all' | ContentStatus) => {
		if (isDeleteModalOpen) return

		resetPageAndSelection()
		setStatusFilter(status)
	}

	const handleCategoryFilterChange = (category: 'all' | CourseCategory) => {
		if (isDeleteModalOpen) return

		resetPageAndSelection()
		setCategoryFilter(category)
	}

	const handleLanguageFilterChange = (language: string) => {
		if (isDeleteModalOpen) return

		resetPageAndSelection()
		setLanguageFilter(language)
	}

	const handleSortChange = (sort: CourseSortOption) => {
		if (isDeleteModalOpen) return

		resetPageAndSelection()
		setSortBy(sort)
	}

	const handlePageChange = (nextPage: number) => {
		if (isDeleteModalOpen) return

		clearSelection()
		setPage(Math.min(Math.max(nextPage, 1), totalPages))
	}

	const resetFilters = () => {
		if (isDeleteModalOpen) return

		resetPageAndSelection()
		setSearchQuery('')
		setStatusFilter('all')
		setLevelFilter('all')
		setCategoryFilter('all')
		setLanguageFilter('all')
	}

	const columns = getCourseColumns({
		onDeleteClick: (course) => handleDeleteRequest([course]),
	})

	return (
		<div className='min-w-0 space-y-5'>
			<PageHeader
				title='Управление курсами'
				description='Создание, редактирование и публикация курсов.'
				actions={
					<LinkButton href='/courses/create'>
						<PlusIcon className='h-5 w-5' aria-hidden='true' />

						<span>Создать курс</span>
					</LinkButton>
				}
			/>

			<p className='supporting text-color_text_secondary'>
				Демонстрационный режим. Изменения не сохраняются на сервере.
			</p>

			<CourseFilterBar
				searchQuery={searchQuery}
				onSearchQueryChange={handleSearchChange}
				categoryFilter={categoryFilter}
				onCategoryFilterChange={handleCategoryFilterChange}
				levelFilter={levelFilter}
				onLevelFilterChange={handleLevelFilterChange}
				languageFilter={languageFilter}
				onLanguageFilterChange={handleLanguageFilterChange}
				statusControl={
					<CourseMetrics
						stats={stats}
						statusFilter={statusFilter}
						onStatusFilterChange={handleStatusFilterChange}
					/>
				}
			/>

			<CourseBulkActions
				selectedCount={selectedCount}
				isProcessing={isDeleteModalOpen}
				onPublish={() => handleBulkStatusChange('publish')}
				onArchive={() => handleBulkStatusChange('archive')}
				onDelete={() => handleDeleteRequest(selectedCourses)}
			/>

			<CourseBulkActionResult
				result={result}
				error={null}
				onClose={clearResult}
			/>

			<DataTable<Course>
				data={paginatedCourses}
				columns={columns}
				getRowKey={(course) => course.id}
				tableClassName='min-w-[850px]'
				selection={{
					isSelected: (course) => isSelected(course.id),
					isAllSelected,
					isIndeterminate,
					disabled: isDeleteModalOpen,
					getRowLabel: (course) => `Выбрать курс ${course.title}`,
					onRowChange: (course, checked) => {
						if (isDeleteModalOpen) return

						toggleCourse(course.id, checked)
					},
					onAllChange: (checked) => {
						if (isDeleteModalOpen) return

						toggleAll(checked)
					},
				}}
				toolbar={
					<>
						<h2 className='headline-table'>
							Все курсы
							<span className='ml-2 text-sm font-normal text-color_text_secondary'>
								({filteredCourses.length} из {courses.length})
							</span>
						</h2>

						<CourseSortSelect
							value={sortBy}
							onChange={handleSortChange}
						/>
					</>
				}
				emptyState={
					<CourseEmptyState
						hasCourses={courses.length > 0}
						onResetFilters={resetFilters}
					/>
				}
				footer={
					filteredCourses.length > 0 ? (
						<CoursePagination
							page={currentPage}
							pageSize={PAGE_SIZE}
							totalItems={filteredCourses.length}
							onPageChange={handlePageChange}
						/>
					) : undefined
				}
			/>

			<CourseDeleteModal
				courses={coursesToDelete}
				isDeleting={false}
				onClose={handleDeleteClose}
				onConfirm={handleDeleteConfirm}
			/>
		</div>
	)
}
