import {
	BulkActions,
	type BulkAction,
} from '@/src/components/bulk-actions/BulkActions'

type CourseBulkActionsProps = {
	selectedCount: number
	isProcessing?: boolean
	onPublish: () => void
	onArchive: () => void
	onDelete: () => void
}

export const CourseBulkActions = ({
	selectedCount,
	isProcessing = false,
	onPublish,
	onArchive,
	onDelete,
}: CourseBulkActionsProps) => {
	if (selectedCount === 0) return null

	const actions: BulkAction[] = [
		{
			id: 'publish',
			label: 'Опубликовать',
			color: 'success',
			onClick: onPublish,
		},
		{
			id: 'archive',
			label: 'Архивировать',
			color: 'warning',
			onClick: onArchive,
		},
		{
			id: 'delete',
			label: 'Удалить',
			color: 'danger',
			onClick: onDelete,
		},
	]

	return (
		<BulkActions
			selectedCount={selectedCount}
			isProcessing={isProcessing}
			actions={actions}
			className='p-3'
		/>
	)
}
