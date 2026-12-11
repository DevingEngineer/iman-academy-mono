const priceFormatter = new Intl.NumberFormat('ru-RU')

const precisePriceFormatter = new Intl.NumberFormat('ru-RU', {
	maximumFractionDigits: 2,
})

export function formatPrice(
	price: number,
	currency: string,
	maximumFractionDigits: 2 | 3 = 3
): string {
	if (!Number.isFinite(price)) return '—'

	const formatter =
		maximumFractionDigits === 2 ? precisePriceFormatter : priceFormatter

	const currencyLabel = currency === 'KGS' ? 'сом' : currency

	return `${formatter.format(price)} ${currencyLabel}`
}
