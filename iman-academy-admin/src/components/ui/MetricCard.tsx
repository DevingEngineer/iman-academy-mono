import type { ReactNode } from 'react'

type MetricCardProps = {
	label: string
	value: number | null
	icon: ReactNode
	isLoading?: boolean
}

const numberFormatter = new Intl.NumberFormat('ru-RU')

export const MetricCard = ({
	label,
	value,
	icon,
	isLoading = false,
}: MetricCardProps) => (
	<div
		aria-busy={isLoading}
		className='min-w-0 space-y-3 rounded-lg border border-color_border_light bg-color_bg_white p-5 w650:p-4'
	>
		<div
			aria-hidden='true'
			className='flex h-10 w-10 items-center justify-center rounded-lg bg-color_brand_primary/10 text-color_brand_primary w650:h-9 w650:w-9'
		>
			{icon}
		</div>

		<div className='space-y-1'>
			{isLoading ? (
				<div
					role='status'
					aria-label={`Загрузка: ${label}`}
					className='flex h-8 items-center'
				>
					<div
						aria-hidden='true'
						className='h-6 w-14 rounded bg-color_bg_gray motion-safe:animate-pulse'
					/>
				</div>
			) : (
				<p className='text-2xl font-semibold tabular-nums text-color_text_primary'>
					{value === null ? '—' : numberFormatter.format(value)}
				</p>
			)}

			<p className='supporting text-color_text_secondary'>{label}</p>
		</div>
	</div>
)
