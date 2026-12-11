import Link from 'next/link'
import type { Module } from '../../types/course-types'

type CourseCurriculumSummaryProps = {
	courseId: string
	modules: Module[]
	isLoading?: boolean
	hasError?: boolean
}

const PREVIEW_MODULES_COUNT = 3

const pluralRules = new Intl.PluralRules('ru-RU')

const formatLessonsCount = (count: number): string => {
	const category = pluralRules.select(count)

	const label =
		category === 'one' ? 'урок' : category === 'few' ? 'урока' : 'уроков'

	return `${count} ${label}`
}

export const CourseCurriculumSummary = ({
	courseId,
	modules,
	isLoading = false,
	hasError = false,
}: CourseCurriculumSummaryProps) => {
	const programHref = `/courses/${courseId}/content`

	const previewModules = [...modules]
		.sort((first, second) => first.order - second.order)
		.slice(0, PREVIEW_MODULES_COUNT)

	return (
		<section
			aria-label='Программа курса'
			aria-busy={isLoading}
			className='min-w-0 space-y-4 rounded-lg border border-color_border_light bg-color_bg_white p-5 w650:p-4'
		>
			<div className='flex flex-wrap items-center justify-between gap-3 border-b border-color_border_light pb-4'>
				<h2 className='body-medium text-color_text_primary'>
					Программа курса
				</h2>

				<Link
					href={programHref}
					className='supporting inline-flex shrink-0 items-center gap-2 font-medium text-color_brand_primary transition-opacity hover:opacity-80'
				>
					Перейти к программе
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
						<path d='M5 12h14m-6-6 6 6-6 6' />
					</svg>
				</Link>
			</div>

			{isLoading ? (
				<div
					role='status'
					aria-label='Загрузка программы курса'
					className='divide-y divide-color_border_light'
				>
					{Array.from({ length: PREVIEW_MODULES_COUNT }, (_, index) => (
						<div
							key={index}
							aria-hidden='true'
							className='flex items-center gap-3 py-3 motion-safe:animate-pulse'
						>
							<div className='h-10 w-10 shrink-0 rounded-lg bg-color_bg_gray' />

							<div className='min-w-0 flex-1 space-y-2'>
								<div className='h-4 w-2/3 rounded bg-color_bg_gray' />
								<div className='h-3 w-20 rounded bg-color_bg_gray' />
							</div>
						</div>
					))}
				</div>
			) : hasError ? (
				<div role='alert' className='space-y-3 py-8 text-center'>
					<h3 className='body-medium text-color_text_primary'>
						Не удалось загрузить программу
					</h3>

					<p className='supporting text-color_text_secondary'>
						Информация о модулях и уроках временно недоступна.
					</p>
				</div>
			) : modules.length === 0 ? (
				<div className='flex flex-col items-center gap-3 py-8 text-center'>
					<div
						aria-hidden='true'
						className='flex h-14 w-14 items-center justify-center rounded-full bg-color_brand_primary/10 text-color_brand_primary'
					>
						<svg
							viewBox='0 0 24 24'
							fill='none'
							stroke='currentColor'
							strokeWidth='1.7'
							strokeLinecap='round'
							strokeLinejoin='round'
							className='h-7 w-7'
						>
							<path d='m12 2 10 5-10 5L2 7l10-5Z' />
							<path d='m2 12 10 5 10-5' />
							<path d='m2 17 10 5 10-5' />
						</svg>
					</div>

					<h3 className='body-medium text-color_text_primary'>
						Начните наполнение курса
					</h3>

					<p className='supporting max-w-sm text-color_text_secondary'>
						Добавьте первый модуль и создайте уроки для ваших учеников.
					</p>

					<Link
						href={`${programHref}/edit`}
						className='mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-color_brand_primary px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90'
					>
						<svg
							viewBox='0 0 24 24'
							fill='none'
							stroke='currentColor'
							strokeWidth='1.7'
							strokeLinecap='round'
							aria-hidden='true'
							className='h-4 w-4'
						>
							<path d='M12 5v14M5 12h14' />
						</svg>
						Добавить модуль
					</Link>
				</div>
			) : (
				<>
					<ol className='divide-y divide-color_border_light'>
						{previewModules.map((module, index) => (
							<li
								key={module.id}
								className='flex min-w-0 items-center gap-3 py-3 first:pt-0 last:pb-0'
							>
								<span
									aria-hidden='true'
									className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-color_brand_primary/10 text-sm font-semibold tabular-nums text-color_brand_primary'
								>
									{index + 1}
								</span>

								<div className='min-w-0 flex-1 space-y-1'>
									<p className='break-words text-sm font-medium text-color_text_primary'>
										{module.title}
									</p>

									<p className='supporting text-color_text_secondary'>
										{formatLessonsCount(module.subModules.length)}
									</p>
								</div>
							</li>
						))}
					</ol>

					{modules.length > PREVIEW_MODULES_COUNT && (
						<div className='border-t border-color_border_light pt-4 text-center'>
							<Link
								href={programHref}
								className='supporting font-medium text-color_brand_primary transition-opacity hover:opacity-80'
							>
								Все модули ({modules.length})
							</Link>
						</div>
					)}
				</>
			)}
		</section>
	)
}
