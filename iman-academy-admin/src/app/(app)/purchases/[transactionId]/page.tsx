import { TransactionDetails } from '@/src/modules/purchases/components/transaction-details/TransactionDetails'

type TransactionDetailsPageProps = {
	params: Promise<{ transactionId: string }>
}

const TransactionDetailsPage = async ({
	params,
}: TransactionDetailsPageProps) => {
	const { transactionId } = await params

	return <TransactionDetails transactionId={transactionId} />
}

export default TransactionDetailsPage
