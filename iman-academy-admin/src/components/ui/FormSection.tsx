import { cn } from '@/src/lib/cn'
import type { ReactNode } from 'react'

type FormSectionProps = {
	title: string
	children: ReactNode
	className?: string
}

export const FormSection = ({
	title,
	children,
	className,
}: FormSectionProps) => {
	return (
		<section
			className={cn(
				'space-y-5 rounded-lg border border-color_border_light bg-color_bg_white p-5 w650:p-4',
				className
			)}
		>
			<h2 className='body-medium border-b border-color_border_light pb-4'>
				{title}
			</h2>

			{children}
		</section>
	)
}
