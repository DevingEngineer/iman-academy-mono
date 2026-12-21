import { PageHeader } from '@/src/components/ui/PageHeader'
import { Students } from '@/src/modules/students'

const StudentsPage = () => {
	return (
		<>
			<PageHeader
				title='Студенты'
				description='Информация о студентах, доступных курсах и прогрессе обучения.'
			/>

			<Students />
		</>
	)
}

export default StudentsPage
