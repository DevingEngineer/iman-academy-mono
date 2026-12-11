import { getInitials } from '@/src/lib/getInitials'
import Link from 'next/link'
import type { Course } from '../../types/course-types'

type CourseInfoCellProps = {
	course: Course
}

export const CourseInfoCell = ({ course }: CourseInfoCellProps) => {
	const modulesCount = course.modulesCount ?? course.modules.length

	const initials = getInitials(course.title)

	return (
		<div className='flex min-w-0 items-center gap-3'>
			{course.thumbnailUrl ? (
				// eslint-disable-next-line @next/next/no-img-element
				<img
					src={course.thumbnailUrl}
					alt=''
					loading='lazy'
					className='h-11 w-16 shrink-0 rounded-md border border-color_border_light object-cover'
				/>
			) : (
				<div
					aria-hidden='true'
					className='flex h-11 w-16 shrink-0 items-center justify-center rounded-md border border-color_border_light bg-color_bg_gray text-sm font-semibold text-color_brand_primary'
				>
					{initials}
				</div>
			)}

			<div className='min-w-0'>
				<Link
					href={`/courses/${course.id}/description`}
					title={course.title}
					className='supporting line-clamp-2 font-medium transition-colors hover:text-color_brand_primary'
				>
					{course.title}
				</Link>

				<p className='caption mt-1 text-color_text_secondary'>
					Модулей: {modulesCount}
				</p>
			</div>
		</div>
	)
}
