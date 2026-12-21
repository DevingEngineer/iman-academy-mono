import type { ReactNode } from 'react'

type PageHeaderProps = {
	title: string
	description: string
	actions?: ReactNode
}

export const PageHeader = ({
	title,
	description,
	actions,
}: PageHeaderProps) => {
	return (
		<section className='mb-5 flex flex-wrap items-center justify-between gap-4'>
			<div className='min-w-0'>
				<h1 className='text-xl font-semibold leading-[100%]'>{title}</h1>

				<p className='mt-2 text-color_text_secondary leading-[100%]'>
					{description}
				</p>
			</div>

			{actions && (
				<div className='flex shrink-0 flex-wrap items-center gap-2'>
					{actions}
				</div>
			)}
		</section>
	)
}
