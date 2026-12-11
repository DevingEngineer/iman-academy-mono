import { Checkbox } from '@/src/components/ui/Checkbox'
import { cn } from '@/src/lib/cn'
import type { Key, ReactNode } from 'react'

export type DataTableColumn<T> = {
	id: string
	header: ReactNode
	cell: (row: T) => ReactNode
	headerClassName?: string
	cellClassName?: string
}

export type DataTableSelection<T> = {
	isSelected: (row: T) => boolean
	onRowChange: (row: T, checked: boolean) => void
	onAllChange: (checked: boolean) => void
	isAllSelected: boolean
	isIndeterminate?: boolean
	disabled?: boolean
	getRowLabel: (row: T) => string
}

type DataTableProps<T> = {
	data: readonly T[]
	columns: readonly DataTableColumn<T>[]
	getRowKey: (row: T) => Key
	selection?: DataTableSelection<T>
	toolbar?: ReactNode
	footer?: ReactNode
	emptyState?: ReactNode
	isLoading?: boolean
	className?: string
	tableClassName?: string
}

export const DataTable = <T,>({
	data,
	columns,
	getRowKey,
	selection,
	toolbar,
	footer,
	emptyState,
	isLoading = false,
	className,
	tableClassName,
}: DataTableProps<T>) => {
	const columnCount = columns.length + (selection ? 1 : 0)

	return (
		<section
			aria-busy={isLoading}
			className={cn(
				'min-w-0 rounded-lg border border-color_border_light bg-color_bg_white p-5 w650:p-3',
				className
			)}
		>
			{toolbar && (
				<div className='flex flex-wrap items-center justify-between gap-3 border-b border-color_border_light pb-3'>
					{toolbar}
				</div>
			)}

			<div className={cn('max-w-full overflow-x-auto', toolbar && 'mt-5')}>
				<table
					className={cn(
						'w-full border-collapse text-left',
						tableClassName
					)}
				>
					<thead className='bg-color_bg_gray'>
						<tr className='body-medium border-b border-color_border_light'>
							{selection && (
								<th scope='col' className='w-12 px-3 py-2'>
									<div className='flex items-center justify-center'>
										<Checkbox
											checked={selection.isAllSelected}
											indeterminate={selection.isIndeterminate}
											disabled={
												selection.disabled ||
												isLoading ||
												data.length === 0
											}
											onChange={selection.onAllChange}
											ariaLabel='Выбрать все записи на странице'
										/>
									</div>
								</th>
							)}

							{columns.map((column) => (
								<th
									key={column.id}
									scope='col'
									className={cn(
										'whitespace-nowrap px-3 py-2',
										column.headerClassName
									)}
								>
									{column.header}
								</th>
							))}
						</tr>
					</thead>

					<tbody>
						{isLoading ? (
							<tr>
								<td
									colSpan={columnCount}
									className='px-4 py-10 text-center'
								>
									<p
										role='status'
										className='supporting text-color_text_secondary'
									>
										Загрузка...
									</p>
								</td>
							</tr>
						) : data.length === 0 ? (
							<tr>
								<td colSpan={columnCount}>
									{emptyState ?? (
										<p className='supporting px-4 py-10 text-center text-color_text_secondary'>
											Нет данных
										</p>
									)}
								</td>
							</tr>
						) : (
							data.map((row) => (
								<tr
									key={getRowKey(row)}
									className='border-b border-color_border_light transition-colors hover:bg-color_bg_gray'
								>
									{selection && (
										<td className='w-12 px-3 py-2 align-middle'>
											<div className='flex items-center justify-center'>
												<Checkbox
													checked={selection.isSelected(row)}
													disabled={selection.disabled}
													ariaLabel={selection.getRowLabel(row)}
													onChange={(checked) =>
														selection.onRowChange(row, checked)
													}
												/>
											</div>
										</td>
									)}

									{columns.map((column) => (
										<td
											key={column.id}
											className={cn(
												'supporting px-3 py-2 align-middle',
												column.cellClassName
											)}
										>
											{column.cell(row)}
										</td>
									))}
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>

			{footer && <div className='mt-4'>{footer}</div>}
		</section>
	)
}
