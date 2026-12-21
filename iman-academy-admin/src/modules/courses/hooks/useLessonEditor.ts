'use client'

import { useUnsavedChangesGuard } from '@/src/hooks/useUnsavedChangesGuard'
import { logError } from '@/src/lib/log-error'
import { useNavigationGuard } from '@/src/providers/navigation-guard-provider'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { syncSubModuleApi } from '../api/submodule.api'
import type {
	QuizQuestion,
	Step,
	StepType,
	SubModule,
} from '../types/course-types'
import type {
	QuizQuestionHandlers,
	QuizSettingsChanges,
} from '../types/lesson-editor.types'
import {
	getQuestionTypeChanges,
	removeQuestionOption,
	updateCorrectOption,
	updateOptionText,
} from '../utils/lesson-editor-question.utils'
import {
	createOption,
	createQuestion,
	createStep,
} from '../utils/lesson-editor.factory'
import {
	getInitialStepIndex,
	normalizeSteps,
} from '../utils/lesson-editor.utils'
import { validateLessonDraft } from '../utils/lesson-editor.validation'

type UseLessonEditorParams = {
	subModule: SubModule
	courseSlug: string
	stepNumber: string
	onDirtyChange: (isDirty: boolean) => void
	onSaved: (saved: SubModule) => void
}

export const useLessonEditor = ({
	subModule,
	courseSlug,
	stepNumber,
	onDirtyChange,
	onSaved,
}: UseLessonEditorParams) => {
	const router = useRouter()

	const { setGuardState, canNavigate } = useNavigationGuard()

	const [draft, setDraft] = useState<SubModule>(subModule)
	const [saving, setSaving] = useState(false)
	const [saveError, setSaveError] = useState<string | null>(null)
	const savingRef = useRef(false)
	const mountedRef = useRef(false)

	const [activeStepIndex, setActiveStepIndex] = useState(() =>
		getInitialStepIndex(stepNumber)
	)

	const selectedStepIndex =
		draft.steps.length === 0
			? -1
			: Math.min(activeStepIndex, draft.steps.length - 1)

	const selectedStep =
		selectedStepIndex === -1 ? undefined : draft.steps[selectedStepIndex]

	const stepHref = (number: number) =>
		`/courses/edit-lesson/${subModule.id}/step/${number}`

	const initialSnapshot = useMemo(() => JSON.stringify(subModule), [subModule])

	const isDirty = useMemo(
		() => draft !== subModule && JSON.stringify(draft) !== initialSnapshot,
		[draft, subModule, initialSnapshot]
	)

	useUnsavedChangesGuard({
		isDirty,
		isSaving: saving,
	})

	useEffect(() => {
		mountedRef.current = true

		return () => {
			mountedRef.current = false
		}
	}, [])

	useEffect(() => {
		onDirtyChange(isDirty)
	}, [isDirty, onDirtyChange])

	useEffect(() => () => onDirtyChange(false), [onDirtyChange])

	const navigateToStep = (index: number) => {
		if (savingRef.current) return

		setActiveStepIndex(index)

		window.history.replaceState(null, '', stepHref(index + 1))
	}

	const setMetadata = (
		key: 'title' | 'description' | 'estimatedDurationMinutes',
		value: string
	) => {
		if (savingRef.current) return

		setDraft((current) => ({
			...current,
			[key]:
				key === 'estimatedDurationMinutes'
					? value === ''
						? undefined
						: Number(value)
					: value,
		}))
	}

	const updateStep = (stepId: string, updater: (step: Step) => Step) => {
		if (savingRef.current) return

		setDraft((current) => ({
			...current,
			steps: current.steps.map((step) =>
				step.id === stepId ? updater(step) : step
			),
		}))
	}

	const moveStep = (index: number, direction: -1 | 1) => {
		if (savingRef.current || !Number.isInteger(index)) return

		const destination = index + direction

		if (
			index < 0 ||
			index >= draft.steps.length ||
			destination < 0 ||
			destination >= draft.steps.length
		) {
			return
		}

		setDraft((current) => {
			if (
				index >= current.steps.length ||
				destination >= current.steps.length
			) {
				return current
			}

			const steps = [...current.steps]

			;[steps[index], steps[destination]] = [
				steps[destination],
				steps[index],
			]

			return {
				...current,
				steps: normalizeSteps(steps),
			}
		})

		navigateToStep(destination)
	}

	const addStep = (stepType: StepType) => {
		if (savingRef.current) return

		const nextStepNumber = draft.steps.length + 1
		const step = createStep(stepType, draft.id, nextStepNumber)

		setDraft((current) => ({
			...current,
			steps: [...current.steps, step],
		}))

		navigateToStep(nextStepNumber - 1)
	}

	const deleteSelectedStep = () => {
		if (
			savingRef.current ||
			!selectedStep ||
			!window.confirm('Удалить урок?')
		) {
			return
		}

		const steps = normalizeSteps(
			draft.steps.filter((step) => step.id !== selectedStep.id)
		)

		setDraft((current) => ({
			...current,
			steps,
		}))

		const nextIndex =
			steps.length === 0 ? 0 : Math.min(selectedStepIndex, steps.length - 1)

		navigateToStep(nextIndex)
	}

	const updateQuestion = (
		stepId: string,
		questionId: string,
		updater: (question: QuizQuestion) => QuizQuestion
	) => {
		updateStep(stepId, (step) => {
			if (step.stepType !== 'Quiz') return step

			return {
				...step,
				questions: step.questions.map((question) =>
					question.id === questionId ? updater(question) : question
				),
			}
		})
	}

	const changeQuestionType = (
		stepId: string,
		question: QuizQuestion,
		type: QuizQuestion['type']
	) => {
		if (savingRef.current) return

		const changes = getQuestionTypeChanges(question, type)

		updateQuestion(stepId, question.id, (current) => ({
			...current,
			...changes,
		}))
	}

	const updateQuizSettings = (
		stepId: string,
		changes: QuizSettingsChanges
	) => {
		updateStep(stepId, (current) =>
			current.stepType === 'Quiz' ? { ...current, ...changes } : current
		)
	}

	const addQuestion = (stepId: string) => {
		if (savingRef.current) return

		const question = createQuestion()

		updateStep(stepId, (current) =>
			current.stepType === 'Quiz'
				? {
						...current,
						questions: [...current.questions, question],
				  }
				: current
		)
	}

	const getQuestionHandlers = (
		stepId: string,
		question: QuizQuestion
	): QuizQuestionHandlers => ({
		onChange: (changes) =>
			updateQuestion(stepId, question.id, (current) => ({
				...current,
				...changes,
			})),

		onTypeChange: (type) => changeQuestionType(stepId, question, type),

		onRemove: () =>
			updateStep(stepId, (current) =>
				current.stepType === 'Quiz'
					? {
							...current,
							questions: current.questions.filter(
								(item) => item.id !== question.id
							),
					  }
					: current
			),

		answerHandlers: {
			onCorrectChange: (optionId, checked) =>
				updateQuestion(stepId, question.id, (current) =>
					updateCorrectOption(current, optionId, checked)
				),

			onOptionChange: (optionId, value) =>
				updateQuestion(stepId, question.id, (current) =>
					updateOptionText(current, optionId, value)
				),

			onAddOption: () => {
				const option = createOption()

				updateQuestion(stepId, question.id, (current) => ({
					...current,
					options: [...(current.options ?? []), option],
				}))
			},

			onRemoveOption: (optionId) =>
				updateQuestion(stepId, question.id, (current) =>
					removeQuestionOption(current, optionId)
				),

			onCorrectAnswerChange: (value) =>
				updateQuestion(stepId, question.id, (current) => ({
					...current,
					correctAnswer: value,
				})),
		},
	})

	const save = async () => {
		if (savingRef.current) return

		const validationError = validateLessonDraft(draft)

		if (validationError) {
			window.alert(validationError)
			return
		}

		const payload = {
			...draft,
			steps: normalizeSteps(draft.steps),
		}

		savingRef.current = true

		setGuardState({
			isDirty,
			isSaving: true,
		})

		setSaving(true)
		setSaveError(null)

		try {
			const saved = await syncSubModuleApi(payload)

			if (!mountedRef.current) return

			const normalized: SubModule = {
				...saved,
				steps: normalizeSteps(saved.steps ?? []),
			}

			setDraft(normalized)
			onDirtyChange(false)
			onSaved(normalized)

			setGuardState({
				isDirty: false,
				isSaving: true,
			})
		} catch (err) {
			logError('Error saving submodule', err)

			if (!mountedRef.current) return

			setSaveError(
				err instanceof Error
					? err.message
					: 'Не удалось сохранить изменения'
			)
		} finally {
			savingRef.current = false

			if (mountedRef.current) {
				setSaving(false)
			}
		}
	}

	const cancel = () => {
		if (savingRef.current) return

		setGuardState({
			isDirty,
			isSaving: false,
		})

		if (!canNavigate()) return

		onDirtyChange(false)
		router.push(`/courses/${courseSlug}/content`)
	}

	return {
		draft,
		saving,
		saveError,
		isDirty,
		selectedStep,
		selectedStepIndex,
		navigateToStep,
		setMetadata,
		updateStep,
		moveStep,
		addStep,
		deleteSelectedStep,
		updateQuizSettings,
		addQuestion,
		getQuestionHandlers,
		save,
		cancel,
	}
}
