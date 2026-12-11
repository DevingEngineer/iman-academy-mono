export const safeDecodeURIComponent = (value: string): string => {
	try {
		return decodeURIComponent(value)
	} catch (error: unknown) {
		if (error instanceof URIError) {
			return value
		}

		throw error
	}
}
