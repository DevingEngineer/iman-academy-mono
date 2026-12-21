import { CourseProgram } from '@/src/modules/courses/components/course-program/CourseProgram'

type CourseContentPageProps = {
	params: Promise<{ slug: string }>
}

const CourseContentPage = async ({ params }: CourseContentPageProps) => {
	const { slug } = await params

	return <CourseProgram courseSlug={slug} />
}

export default CourseContentPage
