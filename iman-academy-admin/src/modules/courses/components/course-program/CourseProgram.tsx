'use client'

import { safeDecodeURIComponent } from '@/src/lib/safe-decode-uri-component'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { fetchCourseSyllabusApi } from '../../api/syllabus.api'
import { mapSyllabusTreeToCourseModules } from '../../mappers/syllabus.mapper'
import type { CourseProgramItemFormValues } from '../../schemas/course-program.schema'
import type { Module, SubModule } from '../../types/course-types'
import { CourseModuleCard } from './CourseModuleCard'
import { CourseProgramHeader } from './CourseProgramHeader'
import { CourseProgramItemDialog } from './CourseProgramItemDialog'
import {
	CourseProgramEmptyState,
	CourseProgramErrorState,
	CourseProgramLoadingState,
} from './CourseProgramState'

type CourseProgramProps = {
	courseSlug: string
}

type ProgramResult = {
	courseId: string
	requestVersion: number
	modules: Module[] | null
	persistedLessonIds: ReadonlySet<string>
}

type ProgramDialogState =
	| {
			entity: 'module'
			mode: 'create'
	  }
	| {
			entity: 'module'
			mode: 'edit'
			module: Module
	  }
	| {
			entity: 'lesson'
			mode: 'create'
			module: Module
	  }
	| {
			entity: 'lesson'
			mode: 'edit'
			module: Module
			lesson: SubModule
	  }

const EMPTY_MODULES: Module[] = []

const getDialogItem = (
	dialog: ProgramDialogState
): Module | SubModule | undefined => {
	if (dialog.mode === 'create') return undefined

	return dialog.entity === 'module' ? dialog.module : dialog.lesson
}

const getDialogInitialValues = (
	dialog: ProgramDialogState
): CourseProgramItemFormValues | undefined => {
	const item = getDialogItem(dialog)

	if (!item) return undefined

	return {
		title: item.title,
		description: item.description ?? '',
	}
}

const CourseProgramContent = ({ courseSlug }: CourseProgramProps) => {
	const courseId = safeDecodeURIComponent(courseSlug)

	const [requestVersion, setRequestVersion] = useState(0)

	const [result, setResult] = useState<ProgramResult | null>(null)

	const [expandedModuleIds, setExpandedModuleIds] = useState<
		ReadonlySet<string>
	>(() => new Set())

	const [dialog, setDialog] = useState<ProgramDialogState | null>(null)

	useEffect(() => {
		const controller = new AbortController()
		const { signal } = controller

		fetchCourseSyllabusApi(courseId, signal)
			.then((tree) => {
				if (signal.aborted) return

				const modules = mapSyllabusTreeToCourseModules(
					tree.courseId ?? courseId,
					tree
				)

				const persistedLessonIds = new Set<string>()

				for (const courseModule of tree.modules ?? []) {
					for (const lesson of courseModule.subModules ?? []) {
						if (lesson.subModuleId) {
							persistedLessonIds.add(lesson.subModuleId)
						}
					}
				}

				setResult({
					courseId,
					requestVersion,
					modules,
					persistedLessonIds,
				})
			})
			.catch(() => {
				if (signal.aborted) return

				setResult({
					courseId,
					requestVersion,
					modules: null,
					persistedLessonIds: new Set(),
				})
			})

		return () => {
			controller.abort()
		}
	}, [courseId, requestVersion])

	const currentResult =
		result?.courseId === courseId && result.requestVersion === requestVersion
			? result
			: null

	const isLoading = currentResult === null

	const hasError = currentResult !== null && currentResult.modules === null

	const modules = [...(currentResult?.modules ?? EMPTY_MODULES)].sort(
		(first, second) => first.order - second.order
	)

	const lessonsCount = modules.reduce(
		(total, module) => total + module.subModules.length,
		0
	)

	const allExpanded =
		modules.length > 0 &&
		modules.every((module) => expandedModuleIds.has(module.id))

	const handleToggleModule = (moduleId: string) => {
		setExpandedModuleIds((previous) => {
			const next = new Set(previous)

			if (next.has(moduleId)) {
				next.delete(moduleId)
			} else {
				next.add(moduleId)
			}

			return next
		})
	}

	const handleToggleAll = () => {
		setExpandedModuleIds(
			allExpanded ? new Set() : new Set(modules.map((module) => module.id))
		)
	}

	const handleRetry = () => {
		setRequestVersion((previous) => previous + 1)
	}

	const handleAddModule = () => {
		setDialog({
			entity: 'module',
			mode: 'create',
		})
	}

	const handleCloseDialog = () => {
		setDialog(null)
	}

	const dialogItem = dialog ? getDialogItem(dialog) : undefined

	return (
		<section
			aria-label='Программа курса'
			aria-busy={isLoading}
			className='flex min-w-0 flex-col gap-5'
		>
			{isLoading || hasError ? (
				<div className='space-y-1'>
					<h2 className='text-xl font-semibold text-color_text_primary'>
						Программа курса
					</h2>

					<p className='supporting text-color_text_secondary'>
						{isLoading ? 'Загрузка программы...' : 'Программа недоступна'}
					</p>
				</div>
			) : (
				<CourseProgramHeader
					modulesCount={modules.length}
					lessonsCount={lessonsCount}
					allExpanded={allExpanded}
					onToggleAll={handleToggleAll}
					onAddModule={handleAddModule}
					structureEditHref={`/courses/${courseSlug}/content/edit`}
				/>
			)}

			{hasError && (
				<div className='flex justify-end'>
					<Link
						href={`/courses/${courseSlug}/content/edit`}
						className='supporting font-medium text-color_brand_primary transition-opacity hover:opacity-80'
					>
						Управление структурой
					</Link>
				</div>
			)}

			{isLoading ? (
				<CourseProgramLoadingState />
			) : hasError ? (
				<CourseProgramErrorState onRetry={handleRetry} />
			) : modules.length === 0 ? (
				<CourseProgramEmptyState onAddModule={handleAddModule} />
			) : (
				<ol className='space-y-3'>
					{modules.map((module, index) => (
						<CourseModuleCard
							key={module.id}
							module={module}
							number={index + 1}
							isExpanded={expandedModuleIds.has(module.id)}
							onToggle={() => handleToggleModule(module.id)}
							onEdit={() =>
								setDialog({
									entity: 'module',
									mode: 'edit',
									module,
								})
							}
							onAddLesson={() =>
								setDialog({
									entity: 'lesson',
									mode: 'create',
									module,
								})
							}
							getLessonActions={(lesson) => ({
								editHref: currentResult?.persistedLessonIds.has(
									lesson.id
								)
									? `/courses/edit-lesson/${encodeURIComponent(
											lesson.id
									  )}/step/1`
									: undefined,
								onRename: () =>
									setDialog({
										entity: 'lesson',
										mode: 'edit',
										module,
										lesson,
									}),
							})}
						/>
					))}
				</ol>
			)}

			{dialog && (
				<>
					<p className='supporting text-color_text_secondary'>
						Сохранение в новых формах пока не подключено. Для изменения
						программы используйте существующий редактор структуры.
					</p>

					<CourseProgramItemDialog
						isOpen
						entity={dialog.entity}
						mode={dialog.mode}
						itemId={dialogItem?.id}
						initialValues={getDialogInitialValues(dialog)}
						parentModuleTitle={
							dialog.entity === 'lesson'
								? dialog.module.title
								: undefined
						}
						onClose={handleCloseDialog}
					/>
				</>
			)}
		</section>
	)
}

export const CourseProgram = ({ courseSlug }: CourseProgramProps) => (
	<CourseProgramContent key={courseSlug} courseSlug={courseSlug} />
)
