export const normalizeProgress = (value: number | null): number | null => {
	if (value === null || !Number.isFinite(value) || value < 0 || value > 100) {
		return null
	}

	return value
}
