export type StudentCourseProgress = {
	courseId: string
	courseTitle: string
	completedLessons: number
	totalLessons: number
	progressPercent: number | null
}

export type StudentLearningSummary = {
	inProgressCourses: number
	completedCourses: number
}
