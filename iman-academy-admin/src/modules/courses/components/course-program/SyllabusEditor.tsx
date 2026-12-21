'use client'

import { Button } from '@/src/components/ui/Button'
import { logError } from '@/src/lib/log-error'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
	fetchCourseSyllabusApi,
	syncCourseSyllabusApi,
} from '../../api/syllabus.api'
import {
	mapCourseToSyllabusTree,
	mapSyllabusTreeToCourseModules,
} from '../../mappers/syllabus.mapper'
import { useCourseContext } from '../../providers/course-provider'
import { updateCourse } from '../../services/course.service'
import type { Course, Module } from '../../types/course-types'

const createId = (prefix: string) =>
	`${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

const normalizeOrders = (course: Course): Course => ({
	...course,
	modules: [...course.modules]
		.sort((a, b) => a.order - b.order)
		.map((module, moduleIndex) => ({
			...module,
			order: moduleIndex + 1,
			subModules: [...module.subModules]
				.sort((a, b) => a.order - b.order)
				.map((subModule, subModuleIndex) => ({
					...subModule,
					order: subModuleIndex + 1,
				})),
		})),
})

type EditorFormProps = {
	course: Course
	courseSlug: string
}

const SyllabusEditorForm = ({ course, courseSlug }: EditorFormProps) => {
	const router = useRouter()
	const [draft, setDraft] = useState(() => normalizeOrders(course))
	const [newModuleTitle, setNewModuleTitle] = useState('')
	const [newSubModuleTitles, setNewSubModuleTitles] = useState<
		Record<string, string>
	>({})
	const [isSaving, setIsSaving] = useState(false)
	const shouldLoadSyllabus = Boolean(
		course.id && !course.id.startsWith('temp-')
	)

	const [syllabusStatus, setSyllabusStatus] = useState<
		'loading' | 'success' | 'error'
	>(shouldLoadSyllabus ? 'loading' : 'success')

	useEffect(() => {
		if (!shouldLoadSyllabus) return

		const controller = new AbortController()
		const { signal } = controller

		fetchCourseSyllabusApi(course.id, signal)
			.then((tree) => {
				if (signal.aborted) return

				if (
					tree &&
					Array.isArray(tree.modules) &&
					tree.modules.length > 0
				) {
					const mapped = mapSyllabusTreeToCourseModules(course.id, tree)

					setDraft((current) =>
						normalizeOrders({ ...current, modules: mapped })
					)
				}

				setSyllabusStatus('success')
			})
			.catch((err: unknown) => {
				if (signal.aborted) return

				logError('Failed to load course syllabus', err)
				setSyllabusStatus('error')
			})

		return () => {
			controller.abort()
		}
	}, [course.id, shouldLoadSyllabus])

	const updateDraft = (updater: (current: Course) => Course) => {
		setDraft((current) => normalizeOrders(updater(current)))
	}

	const addModule = () => {
		const title = newModuleTitle.trim()
		if (!title) return

		updateDraft((current) => ({
			...current,
			modules: [
				...current.modules,
				{
					id: createId('module'),
					courseId: current.id,
					title,
					order: current.modules.length + 1,
					status: 'draft',
					subModules: [],
				},
			],
		}))
		setNewModuleTitle('')
	}

	const addSubModule = (module: Module) => {
		const title = newSubModuleTitles[module.id]?.trim()
		if (!title) return

		updateDraft((current) => ({
			...current,
			modules: current.modules.map((item) =>
				item.id === module.id
					? {
							...item,
							subModules: [
								...item.subModules,
								{
									id: createId('submodule'),
									moduleId: item.id,
									title,
									order: item.subModules.length + 1,
									steps: [],
								},
							],
					  }
					: item
			),
		}))
		setNewSubModuleTitles((current) => ({ ...current, [module.id]: '' }))
	}

	const moveModule = (index: number, direction: -1 | 1) => {
		const destination = index + direction
		if (destination < 0 || destination >= draft.modules.length) return

		updateDraft((current) => {
			const modules = [...current.modules]
			;[modules[index], modules[destination]] = [
				modules[destination],
				modules[index],
			]
			return { ...current, modules }
		})
	}

	const moveSubModule = (
		moduleId: string,
		index: number,
		direction: -1 | 1
	) => {
		updateDraft((current) => ({
			...current,
			modules: current.modules.map((module) => {
				if (module.id !== moduleId) return module
				const destination = index + direction
				if (destination < 0 || destination >= module.subModules.length)
					return module

				const subModules = [...module.subModules]
				;[subModules[index], subModules[destination]] = [
					subModules[destination],
					subModules[index],
				]
				return { ...module, subModules }
			}),
		}))
	}

	const save = async () => {
		if (isSaving || syllabusStatus !== 'success') return

		setIsSaving(true)

		try {
			const normalized = normalizeOrders(draft)
			const tree = mapCourseToSyllabusTree(normalized)
			const updatedTree = await syncCourseSyllabusApi(course.id, tree)

			if (
				updatedTree &&
				Array.isArray(updatedTree.modules) &&
				updatedTree.modules.length > 0
			) {
				const updatedModules = mapSyllabusTreeToCourseModules(
					course.id,
					updatedTree
				)

				await updateCourse(
					normalizeOrders({ ...normalized, modules: updatedModules })
				)
			} else {
				await updateCourse(normalized)
			}

			router.push(`/courses/${courseSlug}/content`)
		} catch (err) {
			logError('Failed to sync syllabus to backend', err)
			alert('Не удалось сохранить содержание курса. Попробуйте еще раз.')
		} finally {
			setIsSaving(false)
		}
	}

	if (syllabusStatus === 'loading') {
		return (
			<p className='text-sm text-slate-500'>Загрузка содержания курса...</p>
		)
	}

	if (syllabusStatus === 'error') {
		return (
			<div className='space-y-4'>
				<p className='text-sm text-red-500'>
					Не удалось загрузить содержание курса.
				</p>

				<Button
					variant='outlined'
					onClick={() => router.push(`/courses/${courseSlug}/content`)}
				>
					Вернуться к содержанию
				</Button>
			</div>
		)
	}

	return (
		<section className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
			<div className='flex items-center justify-between gap-4'>
				<div>
					<h2 className='text-lg font-semibold text-slate-900'>
						Редактирование содержания
					</h2>
					<p className='mt-2 text-sm text-slate-500'>
						Добавляйте, переименовывайте и меняйте порядок модулей.
					</p>
				</div>
				<div className='flex gap-3'>
					<Button
						variant='outlined'
						onClick={() => router.push(`/courses/${courseSlug}/content`)}
					>
						Отмена
					</Button>
					<Button onClick={save} disabled={isSaving}>
						{isSaving ? 'Сохранение...' : 'Сохранить'}
					</Button>
				</div>
			</div>

			<div className='mt-6 flex gap-3'>
				<input
					value={newModuleTitle}
					onChange={(event) => setNewModuleTitle(event.target.value)}
					onKeyDown={(event) => event.key === 'Enter' && addModule()}
					placeholder='Название модуля'
					className='h-10 flex-1 rounded-lg border border-slate-300 px-3 text-sm focus:border-color_brand_primary'
				/>
				<Button onClick={addModule}>Добавить модуль</Button>
			</div>

			<div className='mt-6 space-y-4'>
				{draft.modules.map((module, moduleIndex) => (
					<div
						key={module.id}
						className='rounded-xl border border-slate-200 p-4'
					>
						<div className='flex items-center gap-2'>
							<span className='text-sm font-medium text-slate-500'>
								{module.order}.
							</span>
							<input
								value={module.title}
								onChange={(event) =>
									updateDraft((current) => ({
										...current,
										modules: current.modules.map((item) =>
											item.id === module.id
												? { ...item, title: event.target.value }
												: item
										),
									}))
								}
								className='h-10 flex-1 rounded-lg border border-slate-300 px-3 text-sm focus:border-color_brand_primary'
							/>
							<Button
								size='sm'
								onClick={() => moveModule(moduleIndex, -1)}
								disabled={moduleIndex === 0}
							>
								↑
							</Button>
							<Button
								size='sm'
								onClick={() => moveModule(moduleIndex, 1)}
								disabled={moduleIndex === draft.modules.length - 1}
							>
								↓
							</Button>
							<Button
								size='sm'
								variant='outlined'
								onClick={() => {
									if (
										window.confirm(
											'Удалить модуль и все его подразделы?'
										)
									) {
										updateDraft((current) => ({
											...current,
											modules: current.modules.filter(
												(item) => item.id !== module.id
											),
										}))
									}
								}}
							>
								Удалить
							</Button>
						</div>

						<div className='mt-4 space-y-2 border-l-2 border-slate-100 pl-4'>
							{module.subModules.map((subModule, subModuleIndex) => (
								<div
									key={subModule.id}
									className='flex items-center gap-2'
								>
									<span className='text-xs text-slate-500'>
										{module.order}.{subModule.order}
									</span>
									<input
										value={subModule.title}
										onChange={(event) =>
											updateDraft((current) => ({
												...current,
												modules: current.modules.map((item) =>
													item.id === module.id
														? {
																...item,
																subModules: item.subModules.map(
																	(child) =>
																		child.id === subModule.id
																			? {
																					...child,
																					title: event
																						.target.value,
																			  }
																			: child
																),
														  }
														: item
												),
											}))
										}
										className='h-9 flex-1 rounded-lg border border-slate-300 px-3 text-sm focus:border-color_brand_primary'
									/>
									<Button
										size='sm'
										onClick={() =>
											moveSubModule(module.id, subModuleIndex, -1)
										}
										disabled={subModuleIndex === 0}
									>
										↑
									</Button>
									<Button
										size='sm'
										onClick={() =>
											moveSubModule(module.id, subModuleIndex, 1)
										}
										disabled={
											subModuleIndex === module.subModules.length - 1
										}
									>
										↓
									</Button>
									<Button
										size='sm'
										variant='outlined'
										onClick={() => {
											if (window.confirm('Удалить подраздел?')) {
												updateDraft((current) => ({
													...current,
													modules: current.modules.map((item) =>
														item.id === module.id
															? {
																	...item,
																	subModules:
																		item.subModules.filter(
																			(child) =>
																				child.id !==
																				subModule.id
																		),
															  }
															: item
													),
												}))
											}
										}}
									>
										Удалить
									</Button>
								</div>
							))}
							<div className='flex gap-2 pt-2'>
								<input
									value={newSubModuleTitles[module.id] ?? ''}
									onChange={(event) =>
										setNewSubModuleTitles((current) => ({
											...current,
											[module.id]: event.target.value,
										}))
									}
									onKeyDown={(event) =>
										event.key === 'Enter' && addSubModule(module)
									}
									placeholder='Название подраздела'
									className='h-9 flex-1 rounded-lg border border-slate-300 px-3 text-sm focus:border-color_brand_primary'
								/>
								<Button size='sm' onClick={() => addSubModule(module)}>
									Добавить подраздел
								</Button>
							</div>
						</div>
					</div>
				))}
			</div>
		</section>
	)
}

export const SyllabusEditor = ({ courseSlug }: { courseSlug: string }) => {
	const { course, loading } = useCourseContext()

	if (loading && !course)
		return <p className='text-sm text-slate-500'>Загрузка курса...</p>
	if (!course) return <p className='text-sm text-red-500'>Курс не найден</p>

	return (
		<SyllabusEditorForm
			key={course.id}
			course={course}
			courseSlug={courseSlug}
		/>
	)
}
