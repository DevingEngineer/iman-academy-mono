import { SettingsNav } from '@/src/components/SettingsNav'
import { PageHeader } from '@/src/components/ui/PageHeader'
import type { ReactNode } from 'react'

type SettingsLayoutProps = {
	children: ReactNode
}

const SettingsLayout = ({ children }: SettingsLayoutProps) => {
	return (
		<>
			<PageHeader
				title='Настройки'
				description='Управление личным профилем и безопасностью аккаунта.'
			/>

			<div className='flex min-w-0 flex-col gap-6'>
				<SettingsNav />
				{children}
			</div>
		</>
	)
}

export default SettingsLayout
