import { isAxiosError } from 'axios'

export function logError(context: string, error: unknown): void {
	if (isAxiosError(error)) {
		console.error(context, {
			type: 'AxiosError',
			status: error.response?.status,
		})

		return
	}

	console.error(context, {
		type: error instanceof Error ? 'Error' : 'UnknownError',
	})
}
