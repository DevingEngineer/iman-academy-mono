import { Button } from '@/src/components/ui/Button'
import { cn } from '@/src/lib/cn'
import type { ButtonColors } from '@/src/types/button'

export type BulkAction = {
	id: string
	label: string
	color?: ButtonColors
	disabled?: boolean
	onClick: () => void
}

type BulkActionsProps = {
	selectedCount: number
	actions: readonly BulkAction[]
	isProcessing?: boolean
	className?: string
}

export const BulkActions = ({
	selectedCount,
	actions,
	isProcessing = false,
	className,
}: BulkActionsProps) => {
	const hasSelection = selectedCount > 0
	const isDisabled = !hasSelection || isProcessing

	return (
		<div
			className={cn(
				'flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-lg border border-color_border_light bg-color_bg_white p-4 w650:p-3',
				className
			)}
			aria-busy={isProcessing}
		>
			<span className='body text-color_text_primary' aria-live='polite'>
				Выбрано: {selectedCount}
			</span>

			<div className='flex flex-wrap items-center gap-[10px]'>
				{actions.map((action) => (
					<Button
						key={action.id}
						type='button'
						size='sm'
						variant={isDisabled ? 'outlined' : 'contained'}
						color={action.color ?? 'primary'}
						disabled={isDisabled || action.disabled}
						onClick={action.onClick}
						className='h-[29px] py-0'
					>
						{action.label}
					</Button>
				))}
			</div>
		</div>
	)
}
