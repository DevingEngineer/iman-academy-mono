'use client'

import { Avatar } from '@/src/components/ui/Avatar'
import { FormSection } from '@/src/components/ui/FormSection'
import { InformationField } from '@/src/components/ui/InformationField'
import { StatusBadge } from '@/src/components/ui/StatusBadge'
import { useCurrentUser } from '@/src/hooks/useCurrentUser'

export const PersonalProfile = () => {
	const { user, role, displayEmail, displayName } = useCurrentUser()

	return (
		<FormSection title='Личные данные'>
			<div className='flex items-center gap-4'>
				<Avatar name={displayName} size='lg' />

				<div className='min-w-0 space-y-1'>
					<p className='body-medium break-words'>{displayName}</p>

					<p className='supporting text-color_text_secondary'>
						Личный аккаунт
					</p>
				</div>
			</div>

			<dl className='grid grid-cols-2 gap-5 w650:grid-cols-1'>
				<InformationField
					label='Имя пользователя'
					value={user?.userName || '—'}
				/>

				<InformationField label='Роль' value={role || '—'} />

				<InformationField
					label='Электронная почта'
					value={displayEmail || '—'}
				/>

				<InformationField
					label='Статус почты'
					value={
						user ? (
							<StatusBadge
								variant={user.emailConfirmed ? 'success' : 'warning'}
							>
								{user.emailConfirmed
									? 'Подтверждена'
									: 'Не подтверждена'}
							</StatusBadge>
						) : (
							'—'
						)
					}
				/>
			</dl>
		</FormSection>
	)
}
