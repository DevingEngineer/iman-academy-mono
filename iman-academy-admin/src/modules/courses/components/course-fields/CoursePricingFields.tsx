'use client'

import { Input } from '@/src/components/ui/Input'
import { cn } from '@/src/lib/cn'
import { useId } from 'react'
import type { CoursePricingFormValues } from '../../schemas/course-create.schema'

const PRICING_OPTIONS = [
	{
		value: 'free',
		label: 'Бесплатный курс',
		description: 'Доступ без оплаты',
	},
	{
		value: 'paid',
		label: 'Платный курс',
		description: 'Доступ после покупки',
	},
] as const satisfies readonly {
	value: CoursePricingFormValues['type']
	label: string
	description: string
}[]

export type CoursePricingValue = CoursePricingFormValues

type CoursePricingFieldsProps = {
	value: CoursePricingFormValues
	onChange: (value: CoursePricingFormValues) => void
	priceError?: string
	disabled?: boolean
}

export const CoursePricingFields = ({
	value,
	onChange,
	priceError,
	disabled = false,
}: CoursePricingFieldsProps) => {
	const id = useId()

	return (
		<div className='space-y-5'>
			<fieldset disabled={disabled} className='min-w-0'>
				<legend className='mb-2 font-medium leading-[138%]'>
					Тип доступа
				</legend>

				<div className='grid grid-cols-2 gap-3 w650:grid-cols-1'>
					{PRICING_OPTIONS.map((option) => {
						const isSelected = value.type === option.value

						return (
							<label
								key={option.value}
								className={cn(
									'flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors',
									'focus-within:ring-2 focus-within:ring-color_brand_primary focus-within:ring-offset-2',
									isSelected
										? 'border-color_brand_primary bg-color_system_light'
										: 'border-color_border_light bg-color_bg_white hover:border-color_brand_primary',
									disabled && 'cursor-not-allowed opacity-50'
								)}
							>
								<input
									type='radio'
									name={`${id}-pricing-type`}
									value={option.value}
									checked={isSelected}
									onChange={() =>
										onChange({
											...value,
											type: option.value,
										})
									}
									className='mt-0.5 h-[18px] w-[18px] shrink-0 accent-color_brand_primary'
								/>

								<div className='min-w-0 space-y-1'>
									<p
										className={cn(
											'body-medium',
											isSelected && 'text-color_brand_primary'
										)}
									>
										{option.label}
									</p>

									<p className='supporting text-color_text_secondary'>
										{option.description}
									</p>
								</div>
							</label>
						)
					})}
				</div>
			</fieldset>

			{value.type === 'paid' && (
				<div className='max-w-md'>
					<Input
						id={`${id}-price`}
						type='number'
						inputMode='decimal'
						label='Стоимость курса (сом) *'
						value={value.price}
						min={0.01}
						step={0.01}
						required
						disabled={disabled}
						error={Boolean(priceError)}
						placeholder='Например, 2500'
						supportText={
							priceError ?? 'Укажите полную стоимость доступа к курсу.'
						}
						onChange={(event) =>
							onChange({
								...value,
								price: event.target.value,
							})
						}
					/>
				</div>
			)}
		</div>
	)
}
