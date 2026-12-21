import MainLayout from '@/src/layouts/MainLayout'
import { MyCourses } from '@/src/modules/my-courses'
import { MyCoursesProvider } from '@/src/modules/my-courses/providers/MyCoursesProvider'

const MyCoursesPage = () => {
	return (
		<MainLayout>
			<MyCoursesProvider>
				<MyCourses />
			</MyCoursesProvider>
		</MainLayout>
	)
}

export default MyCoursesPage
