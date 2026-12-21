import type { SyllabusTreeDto } from '@/src/types/auth'
import { MOCK_COURSES } from './courses'

type ModuleDefinition = {
	title: string
	lessons: string[]
}

const CURRICULUM_DEFINITIONS: Record<string, ModuleDefinition[]> = {
	'osnovy-aqida': [
		{
			title: 'Введение в Акыда',
			lessons: [
				'Что такое Акыда',
				'Значение вероубеждения',
				'Источники знаний',
			],
		},
		{
			title: 'Столпы веры',
			lessons: [
				'Вера в Аллаха',
				'Вера в ангелов и Писания',
				'Вера в пророков и Судный день',
			],
		},
		{
			title: 'Закрепление знаний',
			lessons: [
				'Вера в предопределение',
				'Повторение материала',
				'Итоговая проверка',
			],
		},
	],

	'arabic-for-beginners': [
		{
			title: 'Арабский алфавит',
			lessons: [
				'Знакомство с алфавитом',
				'Написание букв',
				'Соединение букв',
			],
		},
		{
			title: 'Основы чтения',
			lessons: ['Краткие гласные', 'Долгие гласные', 'Практика чтения'],
		},
		{
			title: 'Базовая лексика',
			lessons: ['Приветствия', 'Повседневные слова', 'Простые выражения'],
		},
		{
			title: 'Основы грамматики',
			lessons: [
				'Именные предложения',
				'Личные местоимения',
				'Итоговая проверка',
			],
		},
	],

	'fiqh-purification-and-prayer': [
		{
			title: 'Основы очищения',
			lessons: ['Значение очищения', 'Малое омовение', 'Полное омовение'],
		},
		{
			title: 'Основы намаза',
			lessons: [
				'Условия намаза',
				'Последовательность действий',
				'Время намаза',
			],
		},
		{
			title: 'Практическое закрепление',
			lessons: [
				'Распространённые ошибки',
				'Повторение материала',
				'Итоговая проверка',
			],
		},
	],

	'quran-and-tajweed': [
		{
			title: 'Куран окууга киришүү',
			lessons: [
				'Куран окуунун мааниси',
				'Араб тамгалары',
				'Тамгалардын айтылышы',
			],
		},
		{
			title: 'Окуунун негиздери',
			lessons: ['Харакаттар', 'Сукун жана шадда', 'Окуу көнүгүүлөрү'],
		},
		{
			title: 'Тажвид эрежелери',
			lessons: [
				'Мадд эрежелери',
				'Нун сакин эрежелери',
				'Мим сакин эрежелери',
			],
		},
		{
			title: 'Практикалык сабактар',
			lessons: [
				'Кыска сүрөлөрдү окуу',
				'Каталарды оңдоо',
				'Жыйынтыктоочу тест',
			],
		},
	],

	'hadith-studies': [
		{
			title: 'Введение в хадисоведение',
			lessons: ['Что такое хадис', 'Значение Сунны', 'Структура хадиса'],
		},
		{
			title: 'Основы изучения хадисов',
			lessons: ['Иснад и матн', 'Категории хадисов', 'Сборники хадисов'],
		},
		{
			title: 'Применение знаний',
			lessons: [
				'Намерение и поступки',
				'Нравственность',
				'Итоговая проверка',
			],
		},
	],

	'islamic-ethics': [
		{
			title: 'Основы нравственности',
			lessons: ['Искренность', 'Честность', 'Терпение'],
		},
		{
			title: 'Культура общения',
			lessons: [
				'Отношение к родителям',
				'Уважение к окружающим',
				'Итоговая проверка',
			],
		},
	],
}

export const MOCK_SYLLABUS_TREES: SyllabusTreeDto[] = MOCK_COURSES.map(
	(course) => {
		const definitions = CURRICULUM_DEFINITIONS[course.slug]

		if (!definitions) {
			throw new Error(`Mock curriculum not found: ${course.slug}`)
		}

		if (definitions.length !== Number(course.modulesCount)) {
			throw new Error(`Mock modules count mismatch: ${course.slug}`)
		}

		return {
			courseId: course.id,
			courseName: course.title,
			modules: definitions.map((definition, moduleIndex) => {
				const moduleOrder = moduleIndex + 1
				const moduleId = `${course.id}-module-${moduleOrder}`

				return {
					moduleId,
					courseId: course.id,
					moduleName: definition.title,
					order: moduleOrder,
					subModules: definition.lessons.map((lesson, lessonIndex) => {
						const lessonOrder = lessonIndex + 1

						return {
							subModuleId: `${moduleId}-lesson-${lessonOrder}`,
							moduleId,
							subModuleName: lesson,
							order: lessonOrder,
						}
					}),
				}
			}),
		}
	}
)
