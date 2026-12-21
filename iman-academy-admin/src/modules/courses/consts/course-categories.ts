export const COURSE_CATEGORY_OPTIONS = [
	{ value: 'arabic', label: 'Арабский язык' },
	{ value: 'quran', label: 'Коран' },
	{ value: 'fiqh', label: 'Фикх' },
	{ value: 'aqida', label: 'Акыда' },
	{ value: 'hadith', label: 'Хадисы' },
	{ value: 'history', label: 'История' },
	{ value: 'ethics', label: 'Этика' },
] as const

export type CourseCategory = (typeof COURSE_CATEGORY_OPTIONS)[number]['value']
