import type { QuizQuestionDto, QuizStepDto } from '@/src/types/auth'
import { MOCK_COURSES } from './courses'
import { MOCK_SYLLABUS_TREES } from './curriculum'

const QUIZ_TEXT = {
	ru: {
		title: 'Проверка знаний',
		description: 'Демонстрационный тест',
		finalTitle: 'Итоговое тестирование',

		singleChoice: {
			prompt: 'Что необходимо сделать перед проверкой знаний?',
			options: [
				'Изучить учебный материал',
				'Пропустить учебный материал',
				'Выбрать случайные ответы',
			],
		},

		multiChoice: {
			prompt: 'Какие действия помогают закрепить знания?',
			options: [
				'Повторение материала',
				'Практические упражнения',
				'Пропуск уроков',
				'Случайный выбор ответов',
			],
		},

		trueFalse: {
			prompt: 'Повторение материала помогает закрепить знания.',
			options: ['Верно', 'Неверно'],
		},

		shortAnswer: {
			prompt: 'Сколько будет два плюс два? Напишите число.',
			correctAnswer: '4',
		},
	},

	ky: {
		title: 'Билимди текшерүү',
		description: 'Демонстрациялык тест',
		finalTitle: 'Жыйынтыктоочу тест',

		singleChoice: {
			prompt: 'Билимди текшерүүдөн мурда эмне кылуу керек?',
			options: [
				'Окуу материалын үйрөнүү',
				'Окуу материалын өткөрүп жиберүү',
				'Жоопторду туш келди тандоо',
			],
		},

		multiChoice: {
			prompt: 'Кайсы аракеттер билимди бекемдөөгө жардам берет?',
			options: [
				'Материалды кайталоо',
				'Практикалык көнүгүүлөр',
				'Сабактарды өткөрүп жиберүү',
				'Жоопторду туш келди тандоо',
			],
		},

		trueFalse: {
			prompt: 'Материалды кайталоо билимди бекемдөөгө жардам берет.',
			options: ['Туура', 'Туура эмес'],
		},

		shortAnswer: {
			prompt: 'Экиге экини кошкондо канча болот? Сан менен жазыңыз.',
			correctAnswer: '4',
		},
	},
}

type QuizLanguage = keyof typeof QUIZ_TEXT

const createOptions = (
	questionId: string,
	options: string[],
	correctIndexes: number[]
) =>
	options.map((text, index) => ({
		id: `${questionId}-option-${index + 1}`,
		text,
		isCorrect: correctIndexes.includes(index),
	}))

const createQuestions = (
	quizId: string,
	language: QuizLanguage,
	isFinalQuiz: boolean
): QuizQuestionDto[] => {
	const text = QUIZ_TEXT[language]

	const singleChoiceId = `${quizId}-question-1`
	const multiChoiceId = `${quizId}-question-2`
	const trueFalseId = `${quizId}-question-3`

	const questions: QuizQuestionDto[] = [
		{
			id: singleChoiceId,
			prompt: text.singleChoice.prompt,
			type: 'SingleChoice',
			points: 1,
			options: createOptions(singleChoiceId, text.singleChoice.options, [0]),
		},
		{
			id: multiChoiceId,
			prompt: text.multiChoice.prompt,
			type: 'MultiChoice',
			points: 2,
			options: createOptions(
				multiChoiceId,
				text.multiChoice.options,
				[0, 1]
			),
		},
		{
			id: trueFalseId,
			prompt: text.trueFalse.prompt,
			type: 'TrueFalse',
			points: 1,
			options: createOptions(trueFalseId, text.trueFalse.options, [0]),
		},
	]

	if (isFinalQuiz) {
		questions.push({
			id: `${quizId}-question-4`,
			prompt: text.shortAnswer.prompt,
			type: 'ShortAnswer',
			points: 1,
			options: [],
			correctAnswer: text.shortAnswer.correctAnswer,
		})
	}

	return questions
}

export const MOCK_QUIZ_STEPS: QuizStepDto[] = MOCK_SYLLABUS_TREES.flatMap(
	(syllabus) => {
		const course = MOCK_COURSES.find((item) => item.id === syllabus.courseId)

		if (!course) {
			throw new Error(`Mock course not found: ${syllabus.courseId}`)
		}

		const language: QuizLanguage = course.language === 'ky' ? 'ky' : 'ru'

		const text = QUIZ_TEXT[language]

		return syllabus.modules.flatMap((module, moduleIndex) => {
			const lesson = module.subModules[module.subModules.length - 1]

			if (!lesson?.subModuleId) {
				throw new Error(`Mock quiz lesson not found: ${module.moduleName}`)
			}

			const quizId = `${lesson.subModuleId}-quiz-1`

			const isFinalQuiz = moduleIndex === syllabus.modules.length - 1

			return [
				{
					id: quizId,
					subModuleId: lesson.subModuleId,
					title: isFinalQuiz ? text.finalTitle : text.title,
					description: text.description,
					order: 3,
					estimatedDurationMinutes: 5,
					isFreePreview: false,
					status: 'published',
					stepType: 'Quiz',
					passingScorePercent: isFinalQuiz ? 80 : 75,
					allowRetake: !isFinalQuiz,
					timeLimitSeconds: isFinalQuiz ? 300 : null,
					questions: createQuestions(quizId, language, isFinalQuiz),
				} satisfies QuizStepDto,
			]
		})
	}
)
