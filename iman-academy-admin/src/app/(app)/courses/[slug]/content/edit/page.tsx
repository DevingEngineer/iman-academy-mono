import { SyllabusEditor } from '@/src/modules/courses/components/course-program/SyllabusEditor'

type EditCourseContentPageProps = {
	params: Promise<{ slug: string }>
}

const EditCourseContentPage = async ({
	params,
}: EditCourseContentPageProps) => {
	const { slug } = await params

	return <SyllabusEditor courseSlug={slug} />
}

export default EditCourseContentPage
