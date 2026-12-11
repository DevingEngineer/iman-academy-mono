'use client'

import { logError } from '@/src/lib/log-error'
import type { SyllabusTreeDto } from '@/src/types'
import { type ReactNode, useEffect, useState } from 'react'
import { fetchSubModuleSyncApi } from '../../api/submodule.api'
import { fetchCourseSyllabusApi } from '../../api/syllabus.api'
import { useLessonEditor } from '../../hooks/useLessonEditor'
import { mapSyllabusTreeToCourseModules } from '../../mappers/syllabus.mapper'
import type { Course, SubModule } from '../../types/course-types'
import { normalizeSteps } from '../../utils/lesson-editor.utils'
import { ContentStepEditor } from './content/ContentStepEditor'
import { LessonEditorHeader } from './LessonEditorHeader'
import { LessonEditorNavigation } from './LessonEditorNavigation'
import { LessonEditorSidebar } from './LessonEditorSidebar'
import { LessonMetadataFields } from './LessonMetadataFields'
import { LessonStepHeader } from './LessonStepHeader'
import { LessonStepList } from './LessonStepList'
import { LessonStepSettings } from './LessonStepSettings'
import { LessonStepTypePicker } from './LessonStepTypePicker'
import { QuizStepEditor } from './quiz/QuizStepEditor'
import { VideoStepEditor } from './video/VideoStepEditor'

type FormProps = {
	subModule: SubModule
	courseSlug: string
	stepNumber: string
	renderCourseNavigation: (disabled: boolean) => ReactNode
	onDirtyChange: (isDirty: boolean) => void
	onSaved: (saved: SubModule) => void
}

const SubmoduleEditorForm = ({
	subModule,
	courseSlug,
	stepNumber,
	renderCourseNavigation,
	onDirtyChange,
	onSaved,
}: FormProps) => {
	const {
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
	} = useLessonEditor({
		subModule,
		courseSlug,
		stepNumber,
		onDirtyChange,
		onSaved,
	})

	return (
		<section
			aria-label='Редактор урока'
			className='flex min-w-0 flex-col gap-5'
		>
			<LessonEditorHeader
				title={draft.title}
				stepsCount={draft.steps.length}
				isDirty={isDirty}
				isSaving={saving}
				saveError={saveError}
				onCancel={cancel}
				onSave={save}
			/>

			<div className='flex min-w-0 items-start gap-5 w850:flex-col'>
				<LessonEditorSidebar
					disabled={saving}
					courseNavigation={renderCourseNavigation(saving)}
					lessonContent={
						<LessonStepList
							steps={draft.steps}
							selectedStepIndex={selectedStepIndex}
							onSelectStep={navigateToStep}
							disabled={saving}
						/>
					}
					stepTypePicker={
						<LessonStepTypePicker onAddStep={addStep} disabled={saving} />
					}
				/>

				<div className='flex min-w-0 flex-1 flex-col gap-5 w850:w-full'>
					<LessonMetadataFields
						metadata={draft}
						onChange={setMetadata}
						disabled={saving}
					/>

					<div className='min-w-0 empty:hidden'>
						{selectedStep && (
							<article
								key={selectedStep.id}
								className='flex min-w-0 flex-col gap-4'
							>
								<LessonStepHeader
									step={selectedStep}
									index={selectedStepIndex}
									totalSteps={draft.steps.length}
									disabled={saving}
									onMoveUp={() => moveStep(selectedStepIndex, -1)}
									onMoveDown={() => moveStep(selectedStepIndex, 1)}
									onRemove={deleteSelectedStep}
								/>

								{selectedStep.stepType === 'Content' && (
									<ContentStepEditor
										value={selectedStep.body}
										disabled={saving}
										onChange={(body) =>
											updateStep(selectedStep.id, (current) =>
												current.stepType === 'Content'
													? { ...current, body }
													: current
											)
										}
									/>
								)}

								{selectedStep.stepType === 'Video' && (
									<VideoStepEditor
										step={selectedStep}
										disabled={saving}
										onChange={(changes) =>
											updateStep(selectedStep.id, (current) =>
												current.stepType === 'Video'
													? { ...current, ...changes }
													: current
											)
										}
									/>
								)}

								{selectedStep.stepType === 'Quiz' && (
									<QuizStepEditor
										step={selectedStep}
										disabled={saving}
										onSettingsChange={(changes) =>
											updateQuizSettings(selectedStep.id, changes)
										}
										onAddQuestion={() => addQuestion(selectedStep.id)}
										getQuestionHandlers={(question) =>
											getQuestionHandlers(selectedStep.id, question)
										}
									/>
								)}

								<LessonStepSettings
									step={selectedStep}
									disabled={saving}
									onChange={(changes) =>
										updateStep(selectedStep.id, (current) => ({
											...current,
											...changes,
										}))
									}
								/>
							</article>
						)}
					</div>
				</div>
			</div>
		</section>
	)
}

type SubmoduleEditorProps = {
	lessonId: string
	stepNumber: string
}

const SubmoduleEditorLoader = ({
	lessonId,
	stepNumber,
}: SubmoduleEditorProps) => {
	const [subModule, setSubModule] = useState<SubModule | null>(null)
	const [syllabusTree, setSyllabusTree] = useState<SyllabusTreeDto | null>(
		null
	)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)
	const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)

	useEffect(() => {
		const controller = new AbortController()
		const { signal } = controller

		fetchSubModuleSyncApi(lessonId, signal)
			.then((data) => {
				if (signal.aborted) return

				if (!data) {
					setError('Подраздел не найден')
					setLoading(false)
					return
				}

				const normalized: SubModule = {
					...data,
					steps: normalizeSteps(data.steps ?? []),
				}

				setSubModule(normalized)
				setLoading(false)

				const courseIdentifier =
					normalized.courseSlug || normalized.courseId

				if (courseIdentifier) {
					fetchCourseSyllabusApi(courseIdentifier, signal)
						.then((tree) => {
							if (signal.aborted) return

							if (tree) {
								setSyllabusTree(tree)
							}
						})
						.catch((err: unknown) => {
							if (signal.aborted) return

							logError('Error loading course syllabus', err)
						})
				}
			})
			.catch((err: unknown) => {
				if (signal.aborted) return

				logError('Error loading submodule', err)

				setError(
					err instanceof Error
						? err.message
						: 'Не удалось загрузить подраздел'
				)

				setLoading(false)
			})

		return () => {
			controller.abort()
		}
	}, [lessonId])

	if (loading)
		return (
			<p className='rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500'>
				Загрузка подраздела...
			</p>
		)

	if (error)
		return (
			<p className='rounded-xl border border-slate-200 bg-white p-6 text-sm text-red-500'>
				Ошибка: {error}
			</p>
		)

	if (!subModule)
		return (
			<p className='rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500'>
				Подраздел не найден.
			</p>
		)

	const courseSlug =
		subModule.courseSlug || subModule.courseId || subModule.moduleId
	const courseTitle =
		subModule.courseTitle || syllabusTree?.courseName || 'Курс'
	const courseId =
		subModule.courseId || syllabusTree?.courseId || subModule.moduleId

	const course: Pick<Course, 'title' | 'slug' | 'modules'> = {
		title: courseTitle,
		slug: courseSlug,
		modules:
			syllabusTree && syllabusTree.modules && syllabusTree.modules.length > 0
				? mapSyllabusTreeToCourseModules(courseId, syllabusTree)
				: [
						{
							id: subModule.moduleId,
							courseId,
							title: '',
							order: 1,
							status: 'draft',
							subModules: [subModule],
						},
				  ],
	}

	return (
		<section className='w-full min-w-0'>
			<div className='mb-6'>
				<p className='text-sm text-slate-500'>
					Курсы / {course.title} / Содержание
				</p>

				<h1 className='mt-2 text-2xl font-semibold text-slate-900'>
					{course.title}
				</h1>
			</div>

			<SubmoduleEditorForm
				key={subModule.id}
				subModule={subModule}
				courseSlug={course.slug}
				stepNumber={stepNumber}
				renderCourseNavigation={(disabled) => (
					<LessonEditorNavigation
						course={course}
						activeSubmoduleId={subModule.id}
						hasUnsavedChanges={hasUnsavedChanges}
						disabled={disabled}
						onDiscardDraft={() => setHasUnsavedChanges(false)}
					/>
				)}
				onDirtyChange={setHasUnsavedChanges}
				onSaved={setSubModule}
			/>
		</section>
	)
}

export const SubmoduleEditor = ({
	lessonId,
	stepNumber,
}: SubmoduleEditorProps) => (
	<SubmoduleEditorLoader
		key={lessonId}
		lessonId={lessonId}
		stepNumber={stepNumber}
	/>
)
