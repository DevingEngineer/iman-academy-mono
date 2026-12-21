import { NavigationTabs } from '@/src/components/ui/NavigationTabs'

const COURSE_NAVIGATION_ITEMS = [
	{
		label: 'Обзор',
		path: 'description',
	},
	{
		label: 'Программа',
		path: 'content',
	},
	{
		label: 'Настройки',
		path: 'settings',
	},
] as const

type CourseNavigationProps = {
	courseSlug: string
}

export const CourseNavigation = ({ courseSlug }: CourseNavigationProps) => {
	const items = COURSE_NAVIGATION_ITEMS.map(({ label, path }) => ({
		label,
		href: `/courses/${courseSlug}/${path}`,
		match: 'parent' as const,
	}))

	return <NavigationTabs items={items} ariaLabel='Навигация по курсу' />
}
