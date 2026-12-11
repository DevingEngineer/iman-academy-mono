import type { ReactNode } from 'react'

type InformationFieldProps = {
	label: string
	value: ReactNode
}

export const InformationField = ({ label, value }: InformationFieldProps) => (
	<div className='min-w-0 space-y-1'>
		<dt className='supporting text-color_text_secondary'>{label}</dt>

		<dd className='break-words text-sm font-medium text-color_text_primary'>
			{value}
		</dd>
	</div>
)
