import type { VideoStepDto } from '@/src/types/auth'
import { MOCK_COURSES } from './courses'
import { MOCK_SYLLABUS_TREES } from './curriculum'

const MOCK_VIDEO_URL = '/mock/videos/lesson-preview.mp4'
const MOCK_VIDEO_DURATION_SECONDS = 60

export const MOCK_VIDEO_STEPS: VideoStepDto[] = MOCK_SYLLABUS_TREES.flatMap(
	(syllabus) => {
		const course = MOCK_COURSES.find((item) => item.id === syllabus.courseId)

		if (!course) {
			throw new Error(`Mock course not found: ${syllabus.courseId}`)
		}

		const isKyrgyz = course.language === 'ky'

		return syllabus.modules.flatMap((module) =>
			module.subModules
				.filter((lesson) => Number(lesson.order) % 2 !== 0)
				.map((lesson) => {
					if (!lesson.subModuleId) {
						throw new Error(
							`Mock lesson ID is missing: ${lesson.subModuleName}`
						)
					}

					return {
						id: `${lesson.subModuleId}-video-1`,
						subModuleId: lesson.subModuleId,
						title: isKyrgyz
							? `Видео сабак: ${lesson.subModuleName}`
							: `Видеоурок: ${lesson.subModuleName}`,
						description: isKyrgyz
							? 'Демонстрациялык видео сабак'
							: 'Демонстрационный видеоурок',
						order: 2,
						estimatedDurationMinutes: Math.ceil(
							MOCK_VIDEO_DURATION_SECONDS / 60
						),
						isFreePreview:
							Number(module.order) === 1 && Number(lesson.order) === 1,
						status: 'published',
						stepType: 'Video',
						videoUrl: MOCK_VIDEO_URL,
						durationSeconds: MOCK_VIDEO_DURATION_SECONDS,
						captionsUrl: null,
						transcript: null,
					} satisfies VideoStepDto
				})
		)
	}
)
