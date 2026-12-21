export type Course = {
	id: string
	title: string
	subtitle: string
	progress: number | null
	isCompleted: boolean | null
	totalLessons: number | null
	completedLessons: number | null
	thumbnailUrl?: string | null
	level?: number | string | null
	tags?: string[]
	modulesCount?: number
	isCatalog?: boolean
}
