import { ConfirmDialog } from '@/src/components/ui/ConfirmDialog'
import type { Banner } from '../../types/banner.types'

type BannerDeleteDialogProps = {
	banner: Banner | null
	isDeleting: boolean
	onClose: () => void
	onConfirm: () => void
}

export const BannerDeleteDialog = ({
	banner,
	isDeleting,
	onClose,
	onConfirm,
}: BannerDeleteDialogProps) => {
	return (
		<ConfirmDialog
			isOpen={banner !== null}
			title='Удаление баннера'
			confirmLabel='Удалить'
			processingLabel='Удаление...'
			confirmColor='danger'
			isProcessing={isDeleting}
			onClose={onClose}
			onConfirm={onConfirm}
		>
			<p>
				Вы действительно хотите удалить баннер{' '}
				<strong>«{banner?.title}»</strong>?
			</p>

			<p>Это действие нельзя отменить.</p>
		</ConfirmDialog>
	)
}
