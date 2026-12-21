'use client'

import { fetchAdminEnrollmentsApi } from '@/src/modules/purchases/api/enrollment.api'
import { useEffect, useState } from 'react'
import { fetchCourseSyllabusApi } from '../../api/syllabus.api'
import { useCourseContext } from '../../providers/course-provider'
import type { Module } from '../../types/course-types'
import { CourseCurriculumSummary } from './CourseCurriculumSummary'
import { CourseInformation } from './CourseInformation'
import { CourseOverviewMetrics } from './CourseOverviewMetrics'

type EnrollmentResult = {
	courseId: string
	count: number | null
}

type SyllabusResult = {
	courseId: string
	modules: Module[] | null
}

export const CourseOverview = ({ courseSlug }: { courseSlug: string }) => {
	const { course, loading } = useCourseContext()
	const [enrollmentResult, setEnrollmentResult] =
		useState<EnrollmentResult | null>(null)

	const [syllabusResult, setSyllabusResult] = useState<SyllabusResult | null>(
		null
	)

	const courseId = course?.id

	const hasCourseModules = Boolean(course?.modules?.length)

	const shouldFetchSyllabus = Boolean(
		courseId && !hasCourseModules && !courseId.startsWith('temp-')
	)

	useEffect(() => {
		if (!courseId) return

		const controller = new AbortController()
		const { signal } = controller

		fetchAdminEnrollmentsApi(signal)
			.then((list) => {
				if (signal.aborted) return

				const count = list.filter(
					(enrollment) => enrollment.courseId === courseId
				).length

				setEnrollmentResult({
					courseId,
					count,
				})
			})
			.catch(() => {
				if (signal.aborted) return

				setEnrollmentResult({
					courseId,
					count: null,
				})
			})

		return () => {
			controller.abort()
		}
	}, [courseId])

	useEffect(() => {
		if (!courseId || !shouldFetchSyllabus) return

		const controller = new AbortController()
		const { signal } = controller

		fetchCourseSyllabusApi(courseId, signal)
			.then((tree) => {
				if (signal.aborted) return

				const modules: Module[] = (tree.modules ?? []).map(
					(module, moduleIndex) => ({
						id: module.moduleId ?? `mod-${moduleIndex}`,
						courseId,
						title: module.moduleName || `Модуль ${moduleIndex + 1}`,
						order: Number(module.order ?? moduleIndex + 1),
						status: 'draft',
						subModules: (module.subModules ?? []).map(
							(subModule, subModuleIndex) => ({
								id:
									subModule.subModuleId ??
									`sub-${moduleIndex}-${subModuleIndex}`,
								moduleId: module.moduleId ?? `mod-${moduleIndex}`,
								title: subModule.subModuleName,
								order: Number(subModule.order ?? subModuleIndex + 1),
								steps: [],
							})
						),
					})
				)

				setSyllabusResult({
					courseId,
					modules,
				})
			})
			.catch(() => {
				if (signal.aborted) return

				setSyllabusResult({
					courseId,
					modules: null,
				})
			})

		return () => {
			controller.abort()
		}
	}, [courseId, shouldFetchSyllabus])

	if (loading && !course) {
		return (
			<div
				role='status'
				className='rounded-lg border border-color_border_light bg-color_bg_white p-8 text-center'
			>
				<p className='supporting text-color_text_secondary'>
					Загрузка информации о курсе...
				</p>
			</div>
		)
	}

	if (!course) return null

	const enrolledCount =
		enrollmentResult?.courseId === course.id ? enrollmentResult.count : null

	const isLoadingEnrollments = enrollmentResult?.courseId !== course.id

	const fetchedModules =
		syllabusResult?.courseId === course.id ? syllabusResult.modules : null

	const modules = hasCourseModules ? course.modules : fetchedModules ?? []

	const isLoadingSyllabus =
		shouldFetchSyllabus && syllabusResult?.courseId !== course.id

	const hasSyllabusError =
		shouldFetchSyllabus &&
		syllabusResult?.courseId === course.id &&
		syllabusResult.modules === null

	const hasCurriculumData = hasCourseModules || fetchedModules !== null

	const modulesCount =
		course.modulesCount ?? (hasCurriculumData ? modules.length : null)

	const lessonsCount = hasCurriculumData
		? modules.reduce(
				(total, module) => total + (module.subModules?.length ?? 0),
				0
		  )
		: null

	const testsCount = modulesCount === 0 && lessonsCount === 0 ? 0 : null

	return (
		<div className='space-y-5'>
			<CourseOverviewMetrics
				modulesCount={modulesCount}
				lessonsCount={lessonsCount}
				testsCount={testsCount}
				studentsCount={enrolledCount}
				isLoadingCurriculum={isLoadingSyllabus}
				isLoadingStudents={isLoadingEnrollments}
			/>

			<CourseInformation course={course} courseSlug={courseSlug} />

			<CourseCurriculumSummary
				courseId={courseSlug}
				modules={modules}
				isLoading={isLoadingSyllabus}
				hasError={hasSyllabusError}
			/>
		</div>
	)
}

export default CourseOverview
