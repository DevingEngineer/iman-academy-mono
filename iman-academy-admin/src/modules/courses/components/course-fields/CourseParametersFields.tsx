'use client'

import { Select, type SelectOption } from '@/src/components/ui/Select'
import { COURSE_CATEGORY_OPTIONS } from '../../consts/course-categories'
import { COURSE_LANGUAGE_OPTIONS } from '../../consts/course-languages'
import { COURSE_LEVEL_OPTIONS } from '../../consts/course-levels'
import type { CourseParametersFormValues } from '../../schemas/course-create.schema'

const CERTIFICATE_OPTIONS = [
	{ value: 'none', label: 'Без сертификата' },
	{ value: 'certificate', label: 'С сертификатом' },
] as const satisfies readonly SelectOption[]

const COURSE_FORMAT_OPTIONS = [
	{ value: 'recorded', label: 'Видеоуроки' },
	{ value: 'live', label: 'Онлайн-занятия' },
	{ value: 'mixed', label: 'Смешанный' },
] as const satisfies readonly SelectOption[]

export type CourseParametersValue = CourseParametersFormValues

type CourseParametersFieldsProps = {
	value: CourseParametersFormValues
	onChange: (value: CourseParametersFormValues) => void
	instructorOptions: readonly SelectOption[]
	categoryError?: string
	disabled?: boolean
}

export const CourseParametersFields = ({
	value,
	onChange,
	instructorOptions,
	categoryError,
	disabled = false,
}: CourseParametersFieldsProps) => {
	const updateField = <K extends keyof CourseParametersFormValues>(
		field: K,
		fieldValue: CourseParametersFormValues[K]
	) => {
		onChange({
			...value,
			[field]: fieldValue,
		})
	}

	return (
		<div className='grid grid-cols-2 items-start gap-5 w650:grid-cols-1'>
			<Select
				label='Преподаватель'
				placeholder='Выберите преподавателя'
				options={instructorOptions}
				value={value.instructorId}
				disabled={disabled}
				onChange={(event) =>
					updateField('instructorId', event.target.value)
				}
			/>

			<Select
				label='Категория *'
				placeholder='Выберите категорию'
				options={COURSE_CATEGORY_OPTIONS}
				value={value.category}
				disabled={disabled}
				required
				error={Boolean(categoryError)}
				supportText={categoryError}
				onChange={(event) => {
					const option = COURSE_CATEGORY_OPTIONS.find(
						(item) => item.value === event.target.value
					)

					if (option) {
						updateField('category', option.value)
					}
				}}
			/>

			<Select
				label='Язык курса'
				options={COURSE_LANGUAGE_OPTIONS}
				value={value.language}
				disabled={disabled}
				onChange={(event) => {
					const option = COURSE_LANGUAGE_OPTIONS.find(
						(item) => item.value === event.target.value
					)

					if (option) {
						updateField('language', option.value)
					}
				}}
			/>

			<Select
				label='Уровень сложности'
				options={COURSE_LEVEL_OPTIONS}
				value={value.level}
				disabled={disabled}
				onChange={(event) => {
					const option = COURSE_LEVEL_OPTIONS.find(
						(item) => item.value === event.target.value
					)

					if (option) {
						updateField('level', option.value)
					}
				}}
			/>

			<Select
				label='Сертификат'
				options={CERTIFICATE_OPTIONS}
				value={value.certificate}
				disabled={disabled}
				onChange={(event) => {
					const option = CERTIFICATE_OPTIONS.find(
						(item) => item.value === event.target.value
					)

					if (option) {
						updateField('certificate', option.value)
					}
				}}
			/>

			<Select
				label='Формат обучения'
				options={COURSE_FORMAT_OPTIONS}
				value={value.format}
				disabled={disabled}
				onChange={(event) => {
					const option = COURSE_FORMAT_OPTIONS.find(
						(item) => item.value === event.target.value
					)

					if (option) {
						updateField('format', option.value)
					}
				}}
			/>
		</div>
	)
}
