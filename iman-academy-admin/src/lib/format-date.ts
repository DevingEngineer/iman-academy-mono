const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
	day: 'numeric',
	month: 'short',
	year: 'numeric',
})

const dateTimeFormatter = new Intl.DateTimeFormat('ru-RU', {
	day: '2-digit',
	month: '2-digit',
	year: 'numeric',
	hour: '2-digit',
	minute: '2-digit',
})

export function formatDate(value?: string | null, fallback = ''): string {
	if (!value) return fallback

	const date = new Date(value)

	if (Number.isNaN(date.getTime())) return fallback

	return dateFormatter.format(date)
}

export function formatDateTime(value?: string | null, fallback = ''): string {
	if (!value) return fallback

	const date = new Date(value)

	if (Number.isNaN(date.getTime())) return fallback

	return dateTimeFormatter.format(date)
}
