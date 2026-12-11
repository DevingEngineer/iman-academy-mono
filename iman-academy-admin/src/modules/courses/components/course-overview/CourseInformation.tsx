import { InformationField } from '@/src/components/ui/InformationField'
import { formatDate } from '@/src/lib/format-date'
import { formatPrice } from '@/src/lib/format-price'
import Link from 'next/link'
import type { Course } from '../../types/course-types'

type CourseInformationProps = {
	course: Course
	courseSlug: string
	instructorName?: string | null
	categoryLabel?: string | null
	formatLabel?: string | null
	certificateLabel?: string | null
}

export const CourseInformation = ({
	course,
	courseSlug,
	instructorName,
	categoryLabel,
	formatLabel,
	certificateLabel,
}: CourseInformationProps) => {
	const description = course.description?.trim()

	const fields = [
		{
			label: 'Преподаватель',
			value:
				instructorName?.trim() ||
				(course.instructorIds.length > 0 ? '—' : 'Не назначен'),
		},
		{
			label: 'Категория',
			value: categoryLabel?.trim() || '—',
		},
		{
			label: 'Стоимость',
			value: formatPrice(course.price, course.currency),
		},
		{
			label: 'Тип доступа',
			value: course.price > 0 ? 'Платный' : 'Бесплатный',
		},
		{
			label: 'Формат обучения',
			value: formatLabel?.trim() || '—',
		},
		{
			label: 'Сертификат',
			value: certificateLabel?.trim() || '—',
		},
	]

	return (
		<section
			aria-label='Информация о курсе'
			className='space-y-5 rounded-lg border border-color_border_light bg-color_bg_white p-5 w650:p-4'
		>
			<div className='flex flex-wrap items-center justify-between gap-3 border-b border-color_border_light pb-4'>
				<h2 className='body-medium text-color_text_primary'>
					Информация о курсе
				</h2>

				<Link
					href={`/courses/${courseSlug}/settings`}
					className='supporting inline-flex shrink-0 items-center gap-2 font-medium text-color_brand_primary transition-opacity hover:opacity-80'
				>
					<svg
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='1.7'
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
						className='h-4 w-4'
					>
						<path d='m16 4 4 4' />
						<path d='M4 20l4.5-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L4 20Z' />
					</svg>
					Редактировать
				</Link>
			</div>

			<dl className='grid grid-cols-2 gap-x-6 gap-y-5 w650:gap-4'>
				{fields.map((field) => (
					<InformationField
						key={field.label}
						label={field.label}
						value={field.value}
					/>
				))}
			</dl>

			<div className='space-y-2 border-t border-color_border_light pt-4'>
				<h3 className='body-medium text-color_text_primary'>
					Описание курса
				</h3>

				{description ? (
					<p className='whitespace-pre-wrap break-words text-sm leading-relaxed text-color_text_secondary'>
						{description}
					</p>
				) : (
					<p className='supporting text-color_text_secondary'>
						Описание курса пока не добавлено.
					</p>
				)}
			</div>

			<div className='flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-color_border_light pt-4'>
				<div className='supporting inline-flex items-center gap-2 text-color_text_secondary'>
					<svg
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='1.7'
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
						className='h-4 w-4 shrink-0'
					>
						<rect x='3' y='5' width='18' height='16' rx='2' />
						<path d='M16 3v4M8 3v4M3 10h18' />
					</svg>

					<span>Создан: {formatDate(course.createdAt)}</span>
				</div>

				<div className='supporting inline-flex items-center gap-2 text-color_text_secondary'>
					<svg
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='1.7'
						strokeLinecap='round'
						strokeLinejoin='round'
						aria-hidden='true'
						className='h-4 w-4 shrink-0'
					>
						<circle cx='12' cy='12' r='9' />
						<path d='M12 7v5l3 2' />
					</svg>

					<span>Обновлён: {formatDate(course.updatedAt)}</span>
				</div>
			</div>
		</section>
	)
}
