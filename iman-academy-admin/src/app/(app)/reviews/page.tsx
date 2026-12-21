import { PageHeader } from '@/src/components/ui/PageHeader'
import { Reviews } from '@/src/modules/reviews/components/reviews-list/Reviews'

const ReviewsPage = () => {
	return (
		<>
			<PageHeader
				title='Отзывы'
				description='Просматривайте отзывы студентов о курсах.'
			/>

			<Reviews />
		</>
	)
}

export default ReviewsPage
