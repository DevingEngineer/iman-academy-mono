'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { logout } from '../auth'
import { useCurrentUser } from '../hooks/useCurrentUser'
import { logError } from '../lib/log-error'
import { useNavigationGuard } from '../providers/navigation-guard-provider'
import { Avatar } from './ui/Avatar'
import { DropdownMenu, type DropdownMenuItem } from './ui/DropdownMenu'

export const UserProfile = () => {
	const router = useRouter()
	const { canNavigate } = useNavigationGuard()
	const { displayName, role } = useCurrentUser()

	const [isLoggingOut, setIsLoggingOut] = useState(false)

	const handleOpenProfile = () => {
		if (!canNavigate()) return

		router.push('/settings')
	}

	const handleLogout = async () => {
		if (isLoggingOut || !canNavigate()) return

		setIsLoggingOut(true)

		try {
			await logout()

			router.push('/login')
		} catch (error) {
			logError('Logout failed', error)
		} finally {
			setIsLoggingOut(false)
		}
	}

	const items: DropdownMenuItem[] = [
		{
			id: 'profile',
			label: 'Личный профиль',
			onClick: handleOpenProfile,
		},
		{
			id: 'logout',
			label: 'Выход',
			color: 'danger',
			onClick: handleLogout,
		},
	]

	return (
		<DropdownMenu
			items={items}
			disabled={isLoggingOut}
			ariaLabel={isLoggingOut ? 'Выполняется выход' : 'Меню пользователя'}
			triggerClassName='flex items-center gap-2 rounded-lg text-left transition-opacity hover:opacity-75'
			trigger={
				<>
					<Avatar name={displayName} />

					<span className='min-w-0'>
						<span className='supporting block'>
							{role || 'Пользователь'}
						</span>

						<span className='supporting block text-xs'>
							{displayName}
						</span>
					</span>
				</>
			}
		/>
	)
}
