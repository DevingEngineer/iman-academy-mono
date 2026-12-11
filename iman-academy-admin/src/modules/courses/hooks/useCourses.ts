'use client'

import { logError } from '@/src/lib/log-error'
import { safeDecodeURIComponent } from '@/src/lib/safe-decode-uri-component'
import { useCallback, useEffect, useState } from 'react'
import { fetchCourseById, fetchCourses } from '../api/course.api'
import { subscribeToCourses } from '../services/course-events'
import type { Course } from '../types/course-types'
import { isUuid } from '../utils/is-uuid'

export const useCourses = (): Course[] => {
	const [courses, setCourses] = useState<Course[]>([])

	useEffect(() => {
		let controller: AbortController | null = null

		const load = () => {
			controller?.abort()

			const requestController = new AbortController()
			controller = requestController

			fetchCourses(requestController.signal)
				.then((data) => {
					if (requestController.signal.aborted) return

					setCourses(data)
				})
				.catch((err: unknown) => {
					if (requestController.signal.aborted) return

					logError('Failed to load courses from backend', err)
				})
		}

		load()

		const unsubscribe = subscribeToCourses(load)

		return () => {
			unsubscribe()
			controller?.abort()
		}
	}, [])

	return courses
}

type CourseLoadResult = {
	key: string
	revision: number
	course: Course | null
	error: string | null
}

export const useCourse = (slugOrId?: string) => {
	const clean = slugOrId ? safeDecodeURIComponent(slugOrId) : ''
	const [revision, setRevision] = useState(0)
	const [result, setResult] = useState<CourseLoadResult | null>(null)

	const refresh = useCallback(() => {
		setRevision((current) => current + 1)
	}, [])

	useEffect(() => {
		return subscribeToCourses(refresh)
	}, [refresh])

	useEffect(() => {
		if (!clean) return

		const controller = new AbortController()
		const { signal } = controller

		const fetcher = isUuid(clean)
			? fetchCourseById(clean, signal)
			: fetchCourses(signal).then((list) => {
					const found = list.find(
						(c) => c.slug === clean || c.id === clean
					)

					if (!found) throw new Error('Курс не найден')

					return found
			  })

		fetcher
			.then((data) => {
				if (signal.aborted) return

				setResult({
					key: clean,
					revision,
					course: data,
					error: null,
				})
			})
			.catch((err: unknown) => {
				if (signal.aborted) return

				setResult((previous) => ({
					key: clean,
					revision,
					course: previous?.key === clean ? previous.course : null,
					error:
						err instanceof Error
							? err.message || 'Не удалось загрузить данные курса'
							: 'Не удалось загрузить данные курса',
				}))
			})

		return () => {
			controller.abort()
		}
	}, [clean, revision])

	const currentResult = result?.key === clean ? result : null

	const course = currentResult?.course ?? null
	const error = currentResult?.error ?? null
	const loading = Boolean(clean) && currentResult?.revision !== revision

	return { course, loading, error, refresh }
}
