import { Link } from '@/src/i18n/navigation'

type CoursesStatCardProps = {
	title: string
	value: number | string
	icon: React.FC
	href?: string
}

export const CoursesStatCard = ({
	icon: Icon,
	title,
	value,
	href,
}: CoursesStatCardProps) => {
	const content = (
		<div
			className='
				bg-white flex gap-4 border border-border_devider
				rounded-xl p-5
				w450:h-full w450:flex-col w450:items-center
				w450:gap-2 w450:p-3 w450:text-center
				w370:p-2
			'
		>
			<div className='shrink-0 w450:[&>svg]:size-8'>
				<Icon />
			</div>

			<div className='w450:flex w450:flex-col-reverse w450:items-center w450:gap-1'>
				<span className='body1 text-secondary_text !font-normal w450:!text-xs'>
					{title}
				</span>

				<h4 className='h4 text-primary_text w450:!text-xl'>{value}</h4>
			</div>
		</div>
	)

	return href ? (
		<Link
			href={href}
			className='block rounded-xl transition-shadow hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-system_info'
		>
			{content}
		</Link>
	) : (
		content
	)
}
