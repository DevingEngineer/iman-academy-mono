export type NavigationGuardState = {
	isDirty: boolean
	isSaving: boolean
}

export const canLeavePage = ({
	isDirty,
	isSaving,
}: NavigationGuardState): boolean => {
	if (isSaving) return false

	if (!isDirty) return true

	return window.confirm(
		'У вас есть несохранённые изменения. Покинуть страницу без сохранения?'
	)
}
