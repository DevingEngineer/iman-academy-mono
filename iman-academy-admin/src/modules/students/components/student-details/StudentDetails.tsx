import { Avatar } from '@/src/components/ui/Avatar'
import { BackLink } from '@/src/components/ui/BackLink'
import { InformationField } from '@/src/components/ui/InformationField'
import { StatusBadge } from '@/src/components/ui/StatusBadge'
import { formatDate } from '@/src/lib/format-date'
import { STUDENT_STATUS_CONFIG } from '../../consts/student-statuses'
import type {
	StudentCourseProgress,
	StudentLearningSummary,
} from '../../types/student-learning.types'
import type { Student } from '../../types/student.types'
import { StudentCourses } from './StudentCourses'
import { StudentLearningMetrics } from './StudentLearningMetrics'

type StudentDetailsProps = {
	studentId: string
	student?: Student
	learningSummary?: StudentLearningSummary | null
	courses?: readonly StudentCourseProgress[] | null
}

export const StudentDetails = ({
	studentId,
	student,
	learningSummary,
	courses,
}: StudentDetailsProps) => {
	const status = student
		? STUDENT_STATUS_CONFIG[student.status ?? 'unknown'] ??
		  STUDENT_STATUS_CONFIG.unknown
		: null

	return (
		<div className='min-w-0 space-y-5'>
			<BackLink href='/students' label='Назад к студентам' />

			<section className='space-y-5 rounded-lg border border-color_border_light bg-color_bg_white p-5 w650:p-4'>
				<h1 className='text-xl font-semibold'>Профиль студента</h1>

				<div className='flex flex-wrap items-start justify-between gap-4 border-b border-color_border_light pb-5'>
					<div className='flex min-w-0 items-center gap-3'>
						<Avatar
							name={student?.fullName}
							src={student?.avatarUrl}
							size='lg'
						/>

						<div className='min-w-0 space-y-1'>
							<h2 className='break-words text-lg font-semibold text-color_text_primary'>
								{student?.fullName || '—'}
							</h2>

							{student?.email && (
								<p className='supporting break-all text-color_text_secondary'>
									{student.email}
								</p>
							)}

							<p className='caption break-all text-color_text_secondary'>
								ID: {studentId}
							</p>
						</div>
					</div>

					{status && (
						<StatusBadge variant={status.variant}>
							{status.label}
						</StatusBadge>
					)}
				</div>

				<dl>
					<InformationField
						label='Дата регистрации'
						value={formatDate(student?.createdAt, '—')}
					/>
				</dl>

				{!student && (
					<p className='supporting border-t border-color_border_light pt-4 text-color_text_secondary'>
						Данные о студенте пока недоступны.
					</p>
				)}
			</section>

			<StudentLearningMetrics
				coursesCount={student?.coursesCount}
				summary={learningSummary}
			/>

			<StudentCourses courses={courses} />
		</div>
	)
}
