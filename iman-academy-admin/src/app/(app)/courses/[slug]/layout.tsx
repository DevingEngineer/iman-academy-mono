import { CourseLayoutClient } from '@/src/modules/courses/components/course-layout/CourseLayoutClient'
import { CourseProvider } from '@/src/modules/courses/providers/course-provider'

type CourseLayoutProps = {
	children: React.ReactNode
	params: Promise<{ slug: string }>
}

const CourseLayout = async ({ children, params }: CourseLayoutProps) => {
	const { slug } = await params

	return (
		<CourseProvider courseSlug={slug}>
			<CourseLayoutClient courseSlug={slug}>{children}</CourseLayoutClient>
		</CourseProvider>
	)
}

export default CourseLayout
