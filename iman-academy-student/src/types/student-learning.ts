import type { StudentEnrollmentDto } from './auth'

export type StudentLearningResumeDto = {
	moduleId: string
	moduleName: string
	subModuleId: string
	subModuleName: string
	stepId: string
	stepTitle: string
}

export type StudentCourseLearningDto = Omit<
	StudentEnrollmentDto,
	'progressPercent'
> & {
	completedLessons: number
	totalLessons: number
	progressPercent: number | null
	lastActivityAt: string | null
	resume: StudentLearningResumeDto | null
}

export type StudentLearningSummaryDto = {
	coursesCount: number
	inProgressCourses: number
	completedCourses: number
}

export type StudentLearningDto = {
	summary: StudentLearningSummaryDto
	courses: StudentCourseLearningDto[]
}
