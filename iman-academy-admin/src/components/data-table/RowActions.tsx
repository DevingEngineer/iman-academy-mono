import {
	DropdownMenu,
	type DropdownMenuItem,
} from '@/src/components/ui/DropdownMenu'
import { IconButton } from '@/src/components/ui/IconButton'
import { cn } from '@/src/lib/cn'
import type { ComponentProps } from 'react'

export type RowAction = ComponentProps<typeof IconButton> & {
	id: string
}

type RowActionsProps = {
	actions: readonly RowAction[]
	menuItems?: readonly DropdownMenuItem[]
	menuLabel?: string
	menuDisabled?: boolean
	className?: string
}

export const RowActions = ({
	actions,
	menuItems,
	menuLabel = 'Дополнительные действия',
	menuDisabled = false,
	className,
}: RowActionsProps) => {
	return (
		<div
			className={cn('flex items-center gap-2 whitespace-nowrap', className)}
		>
			{actions.map(({ id, ...action }) => (
				<IconButton key={id} {...action} />
			))}

			{menuItems !== undefined && (
				<DropdownMenu
					items={menuItems}
					ariaLabel={menuLabel}
					disabled={menuDisabled}
				/>
			)}
		</div>
	)
}
