import { Avatar } from '@/src/components/ui/Avatar'
import { BackLink } from '@/src/components/ui/BackLink'
import { InformationField } from '@/src/components/ui/InformationField'
import { StatusBadge } from '@/src/components/ui/StatusBadge'
import { formatDateTime } from '@/src/lib/format-date'
import { formatPrice } from '@/src/lib/format-price'
import { TRANSACTION_STATUS_CONFIG } from '../../consts/transaction-statuses'
import type { Transaction } from '../../types/transaction.types'

type TransactionDetailsProps = {
	transactionId: string
	transaction?: Transaction
}

export const TransactionDetails = ({
	transactionId,
	transaction,
}: TransactionDetailsProps) => {
	const status = transaction
		? TRANSACTION_STATUS_CONFIG[transaction.status] ??
		  TRANSACTION_STATUS_CONFIG.unknown
		: null

	return (
		<div className='min-w-0 space-y-5'>
			<BackLink href='/purchases' label='Назад к платежам' />

			<section className='space-y-5 rounded-lg border border-color_border_light bg-color_bg_white p-5 w650:p-4'>
				<div className='flex flex-wrap items-start justify-between gap-3 border-b border-color_border_light pb-5'>
					<div className='min-w-0 space-y-2'>
						<h1 className='text-xl font-semibold'>Детали платежа</h1>

						<p className='supporting break-all text-color_text_secondary'>
							ID транзакции: {transactionId}
						</p>
					</div>

					{status && (
						<StatusBadge variant={status.variant}>
							{status.label}
						</StatusBadge>
					)}
				</div>

				<div className='space-y-2 border-b border-color_border_light pb-5'>
					<p className='supporting text-color_text_secondary'>
						Сумма платежа
					</p>

					<p className='text-3xl font-semibold tabular-nums text-color_text_primary'>
						{transaction
							? formatPrice(transaction.amount, transaction.currency, 2)
							: '—'}
					</p>
				</div>

				<div className='grid grid-cols-2 gap-8 w650:grid-cols-1 w650:gap-5'>
					<div className='min-w-0 space-y-5'>
						<h2 className='body-medium text-color_text_primary'>
							Информация о студенте
						</h2>

						<div className='flex items-center gap-3'>
							<Avatar
								name={transaction?.studentName}
								src={transaction?.studentAvatarUrl}
								size='lg'
							/>

							<dl className='min-w-0'>
								<InformationField
									label='Имя студента'
									value={transaction?.studentName || '—'}
								/>
							</dl>
						</div>

						<dl className='space-y-5'>
							<InformationField
								label='Email'
								value={transaction?.studentEmail || '—'}
							/>

							<InformationField
								label='Курс'
								value={transaction?.courseTitle || '—'}
							/>
						</dl>
					</div>

					<div className='min-w-0 space-y-5 w650:border-t w650:border-color_border_light w650:pt-5'>
						<h2 className='body-medium text-color_text_primary'>
							Информация о платеже
						</h2>

						<dl className='space-y-5'>
							<InformationField
								label='Способ оплаты'
								value={transaction?.paymentMethod || '—'}
							/>

							<InformationField
								label='Дата и время'
								value={formatDateTime(transaction?.createdAt, '—')}
							/>
						</dl>
					</div>
				</div>

				{!transaction && (
					<p className='supporting border-t border-color_border_light pt-4 text-color_text_secondary'>
						Данные о платеже пока недоступны.
					</p>
				)}
			</section>
		</div>
	)
}
