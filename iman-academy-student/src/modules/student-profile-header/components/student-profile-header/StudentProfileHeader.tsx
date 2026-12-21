'use client'

import { Button } from '@/src/components/UI/Button'
import { Link } from '@/src/i18n/navigation'
import { useAuth } from '@/src/providers/AuthProvider'
import { useState } from 'react'

export const StudentProfileHeader = () => {
	const { user, isAuthenticated, isLoading, logout } = useAuth()
	const [isSigningOut, setIsSigningOut] = useState(false)

	const displayName = user?.userName.trim() || user?.email || 'Гость'

	const initial = displayName.charAt(0).toUpperCase()

	const profileStatus = isLoading
		? 'Проверка авторизации...'
		: isAuthenticated
		? 'Студент'
		: 'Вы не вошли'

	const handleSignOut = async () => {
		setIsSigningOut(true)

		try {
			await logout()
		} finally {
			setIsSigningOut(false)
		}
	}

	return (
		<header className='py-[32px] w-full w550:py-[16px]' aria-busy={isLoading}>
			<div className='px-[85px] pt-[53px] pb-[18px] rounded-3xl flex gap-5 justify-between w-full bg-[linear-gradient(90deg,#091E3A_0%,#091E3A_15%,#2F80ED_55%,#2D9EE0_100%)] w550:rounded-xl w1250:px-[60px] w1050:px-[40px] w850:px-[25px] w1050:pt-[35px] w950:pt-[25px] w550:px-[16px] w650:pt-4 w750:flex-col'>
				<div className='min-w-[350px] flex items-center gap-[26px] w750:min-w-0 w650:gap-[10px]'>
					<div
						className='flex w-[96px] h-[96px] shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/15 text-3xl font-bold text-white w650:w-[51px] w650:h-[51px] w650:text-xl'
						aria-hidden={true}
					>
						{isLoading ? '…' : initial}
					</div>

					<div className='min-w-0 text-white w750:flex items-center justify-between w-full gap-2'>
						<div className='min-w-0'>
							<h5 className='break-words text-xl leading-[32px] font-bold w650:text-xs w650:font-normal'>
								{isLoading ? 'Загрузка...' : displayName}
							</h5>

							<p className='body1 pt-1 pb-4 w650:py-0 w650:text-xs'>
								{profileStatus}
							</p>
						</div>

						{isLoading ? (
							<Button
								className='max-h-[41px] shrink-0 px-4 py-[9px] body1 !font-normal w650:text-xs w650:px-3 w650:py-[6px]'
								disabled
							>
								Проверка...
							</Button>
						) : isAuthenticated ? (
							<Button
								type='button'
								variant='outlined'
								className='max-h-[41px] shrink-0 py-[9px] px-4 body1 !font-normal w650:text-xs w650:px-3 w650:py-[6px]'
								onClick={handleSignOut}
								disabled={isSigningOut}
							>
								{isSigningOut ? 'Выход...' : 'Выйти'}
							</Button>
						) : (
							<Link
								href='/login'
								className='flex max-h-[41px] shrink-0 items-center rounded-lg border-2 border-white px-4 py-[9px] body1 !font-normal text-white w650:text-xs w650:px-3 w650:py-[6px]'
							>
								Войти
							</Link>
						)}
					</div>
				</div>

				<div className='text-white'>
					<h5 className='text-xl leading-[32px] font-bold'>
						Ассаляму Алейкум!
					</h5>

					<p className='body3 max-w-[331px]'>
						{isAuthenticated
							? 'Продолжайте свой путь к знаниям. Изучайте курсы и отслеживайте свои результаты обучения.'
							: 'Войдите в аккаунт, чтобы начать обучение и сохранять свои результаты.'}
					</p>
				</div>
			</div>
		</header>
	)
}
