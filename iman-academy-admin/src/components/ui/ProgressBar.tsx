import { cn } from '@/src/lib/cn'
import { normalizeProgress } from '@/src/lib/normalize-progress'

type ProgressBarProps = {
	value: number | null
	ariaLabel: string
	className?: string
	indicatorClassName?: string
}

export const ProgressBar = ({
	value,
	ariaLabel,
	className,
	indicatorClassName,
}: ProgressBarProps) => {
	const progress = normalizeProgress(value)

	return (
		<div
			role='progressbar'
			aria-label={ariaLabel}
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuenow={progress ?? undefined}
			aria-valuetext={progress === null ? 'Нет данных' : `${progress}%`}
			className={cn(
				'h-2 w-full overflow-hidden rounded-full bg-color_bg_gray',
				className
			)}
		>
			{progress !== null && (
				<div
					aria-hidden='true'
					className={cn(
						'h-full rounded-full bg-color_system_green',
						indicatorClassName
					)}
					style={{ width: `${progress}%` }}
				/>
			)}
		</div>
	)
}
