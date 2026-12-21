import { Footer } from '@/src/components/footer/Footer'
import { Certificates } from '@/src/modules/certificates'
import { ContinueLearning } from '@/src/modules/continue-learning'
import { CoursesStats } from '@/src/modules/courses-stats'
import { MyCourses } from '@/src/modules/my-courses'
import { MyCoursesProvider } from '@/src/modules/my-courses/providers/MyCoursesProvider'
import { StudentProfileHeader } from '@/src/modules/student-profile-header'

const HomePage = () => {
	return (
		<>
			<main className='container'>
				<StudentProfileHeader />

				<MyCoursesProvider>
					<CoursesStats />
					<ContinueLearning />
					<MyCourses />
				</MyCoursesProvider>

				<Certificates />
			</main>

			<Footer />
		</>
	)
}

export default HomePage
