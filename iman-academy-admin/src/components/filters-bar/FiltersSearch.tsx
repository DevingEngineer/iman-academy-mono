import { SearchInput } from '@/src/components/ui/SearchInput'
import { cn } from '@/src/lib/cn'
import type { ComponentProps } from 'react'

type FiltersSearchProps = ComponentProps<typeof SearchInput>

export const FiltersSearch = ({ className, ...props }: FiltersSearchProps) => {
	return (
		<SearchInput
			{...props}
			className={cn(
				'w-full min-w-0 max-w-[380px] basis-[30%] shrink-0',
				'w850:max-w-none w850:basis-full',
				className
			)}
		/>
	)
}
