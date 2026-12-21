import { BookOpenIcon } from '../components/icons/sidebar/BookOpenIcon'
import { GraduationCapIcon } from '../components/icons/sidebar/GraduationCapIcon'
import { ImageIcon } from '../components/icons/sidebar/ImageIcon'
import { LayoutGridIcon } from '../components/icons/sidebar/LayoutGridIcon'
import { MessageSquareIcon } from '../components/icons/sidebar/MessageSquareIcon'
import { SettingsIcon } from '../components/icons/sidebar/SettingsIcon'
import { ShoppingBagIcon } from '../components/icons/sidebar/ShoppingBagIcon'
import { UsersIcon } from '../components/icons/sidebar/UsersIcon'
import { SidebarLink } from '../types/sidebar'

export const SIDEBAR_LINKS: SidebarLink[] = [
	{
		href: '/',
		label: 'Обзор',
		icon: LayoutGridIcon,
	},
	{
		href: '/courses',
		label: 'Курсы',
		icon: BookOpenIcon,
		match: 'parent',
	},
	{
		href: '/purchases',
		label: 'Покупки',
		icon: ShoppingBagIcon,
		match: 'parent',
	},
	{
		href: '/students',
		label: 'Студенты',
		icon: UsersIcon,
		match: 'parent',
	},
	{
		href: '/certificates',
		label: 'Сертификаты',
		icon: GraduationCapIcon,
		match: 'parent',
	},
	{
		href: '/reviews',
		label: 'Отзывы',
		icon: MessageSquareIcon,
	},
	{
		href: '/banners',
		label: 'Баннеры',
		icon: ImageIcon,
		match: 'parent',
	},
	{
		href: '/settings',
		label: 'Настройки',
		icon: SettingsIcon,
		match: 'parent',
	},
] as const
