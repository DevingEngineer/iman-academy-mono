import { NavigationTabs } from '@/src/components/ui/NavigationTabs'

const SETTINGS_LINKS = [
	{
		label: 'Личный профиль',
		href: '/settings',
	},
	{
		label: 'Безопасность',
		href: '/settings/security',
	},
] as const

export const SettingsNav = () => {
	return (
		<NavigationTabs
			items={SETTINGS_LINKS}
			ariaLabel='Навигация по настройкам'
		/>
	)
}
