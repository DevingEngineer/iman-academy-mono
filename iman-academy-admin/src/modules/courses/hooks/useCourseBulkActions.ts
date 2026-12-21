'use client'

import { logError } from '@/src/lib/log-error'
import type { Course } from '@/src/modules/courses/types/course-types'
import { useRef, useState } from 'react'
import {
	executeCourseBulkAction,
	type CourseBulkAction,
	type CourseBulkResult,
} from '../services/course-bulk-actions'

export const useCourseBulkActions = () => {
	const processingRef = useRef(false)

	const [processingAction, setProcessingAction] =
		useState<CourseBulkAction | null>(null)

	const [result, setResult] = useState<CourseBulkResult | null>(null)

	const [error, setError] = useState<string | null>(null)

	const isProcessing = processingAction !== null

	const execute = async (
		courses: readonly Course[],
		action: CourseBulkAction
	): Promise<CourseBulkResult | null> => {
		if (processingRef.current || courses.length === 0) {
			return null
		}

		processingRef.current = true

		setProcessingAction(action)
		setResult(null)
		setError(null)

		try {
			const operationResult = await executeCourseBulkAction(courses, action)

			setResult(operationResult)

			return operationResult
		} catch (error) {
			logError('Ошибка массовой операции с курсами', error)

			setError(
				'Не удалось завершить операцию. Проверьте список курсов и попробуйте ещё раз.'
			)

			return null
		} finally {
			processingRef.current = false
			setProcessingAction(null)
		}
	}

	const clearResult = () => {
		if (processingRef.current) return

		setResult(null)
		setError(null)
	}

	return {
		execute,
		isProcessing,
		processingAction,
		result,
		error,
		clearResult,
	}
}
