import { StudentDetails } from '@/src/modules/students/components/student-details/StudentDetails'

type StudentDetailsPageProps = {
	params: Promise<{ studentId: string }>
}

const StudentDetailsPage = async ({ params }: StudentDetailsPageProps) => {
	const { studentId } = await params

	return <StudentDetails studentId={studentId} />
}

export default StudentDetailsPage
