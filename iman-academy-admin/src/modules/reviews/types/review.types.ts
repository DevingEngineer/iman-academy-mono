export type Review = {
	id: string
	studentName: string
	studentAvatarUrl?: string | null
	courseTitle: string
	content: string
	isRead: boolean
	createdAt: string
}
