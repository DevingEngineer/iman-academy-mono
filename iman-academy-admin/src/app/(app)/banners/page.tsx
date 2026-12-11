import { PlusIcon } from '@/src/components/icons/PlusIcon'
import { LinkButton } from '@/src/components/ui/LinkButton'
import { PageHeader } from '@/src/components/ui/PageHeader'
import { Banners } from '@/src/modules/banners/components/banners-list/Banners'

const BannersPage = () => {
	return (
		<>
			<PageHeader
				title='Баннеры'
				description='Управление баннерами мобильного приложения.'
				actions={
					<LinkButton href='/banners/create'>
						<PlusIcon className='h-5 w-5' aria-hidden='true' />

						<span>Добавить баннер</span>
					</LinkButton>
				}
			/>

			<Banners />
		</>
	)
}

export default BannersPage
