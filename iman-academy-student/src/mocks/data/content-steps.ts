import type { ContentStepDto } from '@/src/types/auth'
import { MOCK_COURSES } from './courses'
import { MOCK_SYLLABUS_TREES } from './curriculum'

const CONTENT_BODY = {
	ru: `
		<h2>Введение в тему</h2>
		<p>
			Этот демонстрационный материал предназначен
			для проверки учебного интерфейса.
		</p>

		<h3>Цели урока</h3>
		<ul>
			<li>Познакомиться с основными понятиями темы.</li>
			<li>Изучить ключевые термины.</li>
			<li>Закрепить полученные знания.</li>
		</ul>

		<h3>Закрепление материала</h3>
		<p>
			Сформулируйте своими словами основную мысль урока.
		</p>
	`,
	ky: `
		<h2>Темага киришүү</h2>
		<p>
			Бул демонстрациялык материал окуу интерфейсин
			текшерүү үчүн даярдалган.
		</p>

		<h3>Сабактын максаттары</h3>
		<ul>
			<li>Теманын негизги түшүнүктөрү менен таанышуу.</li>
			<li>Негизги терминдерди үйрөнүү.</li>
			<li>Алынган билимди бекемдөө.</li>
		</ul>

		<h3>Материалды бекемдөө</h3>
		<p>
			Сабактын негизги оюн өз сөзүңүз менен түшүндүрүңүз.
		</p>
	`,
}

export const MOCK_CONTENT_STEPS: ContentStepDto[] = MOCK_SYLLABUS_TREES.flatMap(
	(syllabus) => {
		const course = MOCK_COURSES.find((item) => item.id === syllabus.courseId)

		if (!course) {
			throw new Error(`Mock course not found: ${syllabus.courseId}`)
		}

		const language = course.language === 'ky' ? 'ky' : 'ru'

		return syllabus.modules.flatMap((module) =>
			module.subModules.map((lesson) => {
				if (!lesson.subModuleId) {
					throw new Error(
						`Mock lesson ID is missing: ${lesson.subModuleName}`
					)
				}

				return {
					id: `${lesson.subModuleId}-content-1`,
					subModuleId: lesson.subModuleId,
					title: lesson.subModuleName,
					description:
						language === 'ky'
							? 'Сабактын окуу материалы'
							: 'Учебный материал урока',
					order: 1,
					estimatedDurationMinutes: 5,
					isFreePreview:
						Number(module.order) === 1 && Number(lesson.order) === 1,
					status: 'published',
					stepType: 'Content',
					body: CONTENT_BODY[language],
					attachments: [],
				} satisfies ContentStepDto
			})
		)
	}
)
