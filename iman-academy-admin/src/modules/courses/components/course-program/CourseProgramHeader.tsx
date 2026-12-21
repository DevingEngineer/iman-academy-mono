import { Button } from '@/src/components/ui/Button'
import Link from 'next/link'

type CourseProgramHeaderProps = {
	modulesCount: number
	lessonsCount: number
	allExpanded: boolean
	onToggleAll: () => void
	onAddModule?: () => void
	structureEditHref?: string
	disabled?: boolean
}

const pluralRules = new Intl.PluralRules('ru-RU')

const formatModulesCount = (count: number): string => {
	const category = pluralRules.select(count)

	const label =
		category === 'one' ? 'модуль' : category === 'few' ? 'модуля' : 'модулей'

	return `${count} ${label}`
}

const formatLessonsCount = (count: number): string => {
	const category = pluralRules.select(count)

	const label =
		category === 'one' ? 'урок' : category === 'few' ? 'урока' : 'уроков'

	return `${count} ${label}`
}

const ICON_PROPS = {
	viewBox: '0 0 24 24',
	fill: 'none',
	stroke: 'currentColor',
	strokeWidth: 1.7,
	strokeLinecap: 'round',
	strokeLinejoin: 'round',
	'aria-hidden': true,
	className: 'h-4 w-4 shrink-0',
} as const

export const CourseProgramHeader = ({
	modulesCount,
	lessonsCount,
	allExpanded,
	onToggleAll,
	onAddModule,
	structureEditHref,
	disabled = false,
}: CourseProgramHeaderProps) => (
	<header className='min-w-0 space-y-4'>
		<div className='flex flex-wrap items-center justify-between gap-3'>
			<div className='min-w-0 space-y-1'>
				<h2 className='text-xl font-semibold text-color_text_primary'>
					Программа курса
				</h2>

				<p className='supporting text-color_text_secondary'>
					{formatModulesCount(modulesCount)}

					<span aria-hidden='true' className='mx-2'>
						·
					</span>

					{formatLessonsCount(lessonsCount)}
				</p>
			</div>

			<Button
				type='button'
				onClick={onAddModule}
				disabled={disabled || !onAddModule}
				className='shrink-0 w650:w-full'
			>
				<svg {...ICON_PROPS}>
					<path d='M12 5v14M5 12h14' />
				</svg>
				Добавить модуль
			</Button>
		</div>

		{(modulesCount > 0 || structureEditHref) && (
			<div className='flex min-w-0 flex-wrap items-center justify-between gap-3'>
				{modulesCount > 0 && (
					<button
						type='button'
						onClick={onToggleAll}
						disabled={disabled}
						className='supporting inline-flex items-center gap-2 rounded-sm font-medium text-color_text_secondary transition-colors hover:text-color_brand_primary focus-visible:outline-2 focus-visible:outline-color_brand_primary disabled:cursor-not-allowed disabled:opacity-50'
					>
						<svg {...ICON_PROPS}>
							{allExpanded ? (
								<path d='m7 14 5-5 5 5M7 21l5-5 5 5' />
							) : (
								<path d='m7 3 5 5 5-5M7 10l5 5 5-5' />
							)}
						</svg>

						{allExpanded ? 'Свернуть все' : 'Раскрыть все'}
					</button>
				)}

				{structureEditHref && !disabled && (
					<Link
						href={structureEditHref}
						className='supporting ml-auto inline-flex items-center gap-2 rounded-sm font-medium text-color_brand_primary transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-color_brand_primary'
					>
						<svg {...ICON_PROPS}>
							<path d='M4 7h16M4 17h16' />
							<circle cx='9' cy='7' r='2' />
							<circle cx='15' cy='17' r='2' />
						</svg>
						Управление структурой
					</Link>
				)}
			</div>
		)}
	</header>
)
