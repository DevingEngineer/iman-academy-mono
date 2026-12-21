import MainLayout from '@/src/layouts/MainLayout'
import { StudentProfileHeader } from '@/src/modules/student-profile-header'
import { SubmoduleLearning } from '@/src/modules/submodule-learning'

type PageProps = {
	params: Promise<{
		id: string
		subModuleId: string
	}>
	searchParams: Promise<{
		stepId?: string | string[]
	}>
}

const SubmodulePage = async ({ params, searchParams }: PageProps) => {
	const { id, subModuleId } = await params
	const { stepId } = await searchParams

	const initialStepId = typeof stepId === 'string' ? stepId : undefined

	return (
		<MainLayout>
			<StudentProfileHeader />

			<SubmoduleLearning
				courseId={id}
				subModuleId={subModuleId}
				initialStepId={initialStepId}
			/>
		</MainLayout>
	)
}

export default SubmodulePage
