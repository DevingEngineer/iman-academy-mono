import { BookOpenIcon } from '@/src/components/icons/sidebar/BookOpenIcon'
import { MetricCard } from '@/src/components/ui/MetricCard'
import type { StudentLearningSummary } from '../../types/student-learning.types'

type StudentLearningMetricsProps = {
	coursesCount?: number | null
	summary?: StudentLearningSummary | null
}

const ICON_PROPS = {
	viewBox: '0 0 24 24',
	fill: 'none',
	stroke: 'currentColor',
	strokeWidth: 1.7,
	strokeLinecap: 'round',
	strokeLinejoin: 'round',
	'aria-hidden': true,
	className: 'h-5 w-5',
} as const

export const StudentLearningMetrics = ({
	coursesCount,
	summary,
}: StudentLearningMetricsProps) => {
	return (
		<section
			aria-label='Показатели обучения студента'
			className='grid grid-cols-3 gap-4 w650:grid-cols-2 w650:gap-3'
		>
			<MetricCard
				label='Доступные курсы'
				value={coursesCount ?? null}
				icon={<BookOpenIcon className='h-5 w-5' />}
			/>

			<MetricCard
				label='В процессе'
				value={summary?.inProgressCourses ?? null}
				icon={
					<svg {...ICON_PROPS}>
						<circle cx='12' cy='12' r='9' />
						<path d='M12 7v5l3 2' />
					</svg>
				}
			/>

			<MetricCard
				label='Завершено'
				value={summary?.completedCourses ?? null}
				icon={
					<svg {...ICON_PROPS}>
						<circle cx='12' cy='12' r='9' />
						<path d='m8 12 3 3 5-6' />
					</svg>
				}
			/>
		</section>
	)
}
