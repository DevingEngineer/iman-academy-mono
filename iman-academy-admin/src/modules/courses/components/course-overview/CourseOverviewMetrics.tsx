import { MetricCard } from '@/src/components/ui/MetricCard'

type CourseOverviewMetricsProps = {
	modulesCount: number | null
	lessonsCount: number | null
	testsCount: number | null
	studentsCount: number | null
	isLoadingCurriculum?: boolean
	isLoadingStudents?: boolean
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

export const CourseOverviewMetrics = ({
	modulesCount,
	lessonsCount,
	testsCount,
	studentsCount,
	isLoadingCurriculum = false,
	isLoadingStudents = false,
}: CourseOverviewMetricsProps) => {
	return (
		<section
			aria-label='Показатели курса'
			className='grid grid-cols-4 gap-4 w650:grid-cols-2 w650:gap-3'
		>
			<MetricCard
				label='Модули'
				value={modulesCount}
				isLoading={isLoadingCurriculum}
				icon={
					<svg {...ICON_PROPS}>
						<path d='m12 2 10 5-10 5L2 7l10-5Z' />
						<path d='m2 12 10 5 10-5' />
						<path d='m2 17 10 5 10-5' />
					</svg>
				}
			/>

			<MetricCard
				label='Уроки'
				value={lessonsCount}
				isLoading={isLoadingCurriculum}
				icon={
					<svg {...ICON_PROPS}>
						<circle cx='12' cy='12' r='9' />
						<path d='m10 8 6 4-6 4V8Z' />
					</svg>
				}
			/>

			<MetricCard
				label='Тесты'
				value={testsCount}
				isLoading={isLoadingCurriculum}
				icon={
					<svg {...ICON_PROPS}>
						<rect x='5' y='4' width='14' height='18' rx='2' />
						<rect x='9' y='2' width='6' height='4' rx='1' />
						<path d='M10 11h5M10 15h5M10 19h5' />
						<path d='M8 11h.01M8 15h.01M8 19h.01' />
					</svg>
				}
			/>

			<MetricCard
				label='Ученики'
				value={studentsCount}
				isLoading={isLoadingStudents}
				icon={
					<svg {...ICON_PROPS}>
						<circle cx='9' cy='8' r='3' />
						<path d='M3 21v-3a6 6 0 0 1 12 0v3' />
						<path d='M16 5a3 3 0 0 1 0 6' />
						<path d='M21 21v-3a6 6 0 0 0-4-5.66' />
					</svg>
				}
			/>
		</section>
	)
}
