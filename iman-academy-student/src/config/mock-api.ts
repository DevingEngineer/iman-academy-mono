export const IS_MOCK_API_ENABLED =
	process.env.NODE_ENV === 'development' &&
	process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'
