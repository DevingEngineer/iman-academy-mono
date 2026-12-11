import { ensureCsrfCookie, http } from '@/src/http'
import type { SubModule } from '../types/course-types'

export async function fetchSubModuleSyncApi(
	subModuleId: string,
	signal?: AbortSignal
): Promise<SubModule | null> {
	const { data } = await http.get<SubModule | null>(
		`/api/submodules-sync/${subModuleId}`,
		{ signal }
	)

	return data ?? null
}

export async function syncSubModuleApi(payload: SubModule): Promise<SubModule> {
	await ensureCsrfCookie()

	const { data } = await http.put<SubModule>(
		'/api/submodules-sync/sync',
		payload
	)

	return data
}
