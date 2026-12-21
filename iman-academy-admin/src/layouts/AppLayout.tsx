'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { Header } from '../components/Header'
import { Sidebar } from '../components/Sidebar'
import { NavigationGuardProvider } from '../providers/navigation-guard-provider'
import { useAuthStore } from '../store/auth'

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
	const router = useRouter()
	const accessToken = useAuthStore((s) => s.accessToken)

	useEffect(() => {
		if (!accessToken) {
			router.replace('/login')
		}
	}, [accessToken, router])

	if (!accessToken) return null

	return (
		<NavigationGuardProvider>
			<Header />

			<div className='flex gap-5 pt-[22px] pb-[94px]'>
				<Sidebar />

				<main className='container pr-5 pl-5 min-w-0 flex-1'>
					{children}
				</main>
			</div>
		</NavigationGuardProvider>
	)
}
