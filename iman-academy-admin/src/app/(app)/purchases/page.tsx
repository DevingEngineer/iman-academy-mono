import { PageHeader } from '@/src/components/ui/PageHeader'
import { Purchases } from '@/src/modules/purchases'

const PurchasesPage = () => {
	return (
		<>
			<PageHeader
				title='Транзакции и оплаты'
				description='История покупок курсов и статусы платежей.'
			/>

			<Purchases />
		</>
	)
}

export default PurchasesPage
