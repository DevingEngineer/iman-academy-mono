'use client'

import { DataTable } from '@/src/components/data-table/DataTable'
import { SortSelect, type SortOption } from '@/src/components/ui/SortSelect'
import type { Transaction } from '../../types/transaction.types'
import { PurchasesFilters } from '../purchases-filters/PurchasesFilters'
import { TRANSACTION_COLUMNS } from '../purchases-table/transaction-columns'

const SORT_OPTIONS = [
	{ value: 'newest', label: 'Сначала новые' },
	{ value: 'oldest', label: 'Сначала старые' },
] as const satisfies readonly SortOption<string>[]

export const Purchases = () => {
	return (
		<div className='min-w-0 space-y-5'>
			<PurchasesFilters />

			<DataTable<Transaction>
				data={[]}
				columns={TRANSACTION_COLUMNS}
				getRowKey={(transaction) => transaction.id}
				tableClassName='min-w-[850px]'
				toolbar={
					<>
						<h2 className='headline-table'>Все покупки</h2>

						<SortSelect
							value='newest'
							options={SORT_OPTIONS}
							onChange={() => {}}
							ariaLabel='Сортировка транзакций'
							disabled
						/>
					</>
				}
				emptyState={
					<p className='supporting px-4 py-10 text-center text-color_text_secondary'>
						Данные о транзакциях пока недоступны
					</p>
				}
			/>
		</div>
	)
}
