export type TransactionStatus =
	| 'pending'
	| 'succeeded'
	| 'failed'
	| 'cancelled'
	| 'refunded'
	| 'unknown'

export type Transaction = {
	id: string
	createdAt: string
	studentName: string
	studentEmail: string
	studentAvatarUrl?: string | null
	courseTitle: string
	amount: number
	currency: string
	paymentMethod: string
	status: TransactionStatus
}
