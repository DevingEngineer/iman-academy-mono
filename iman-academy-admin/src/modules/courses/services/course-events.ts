const COURSES_UPDATED_EVENT = 'iman-course-admin:courses-updated'

export const notifyCoursesUpdated = () => {
	if (typeof window !== 'undefined') {
		window.dispatchEvent(new Event(COURSES_UPDATED_EVENT))
	}
}

export const subscribeToCourses = (onStoreChange: () => void) => {
	if (typeof window === 'undefined') return () => {}
	window.addEventListener(COURSES_UPDATED_EVENT, onStoreChange)

	return () => {
		window.removeEventListener(COURSES_UPDATED_EVENT, onStoreChange)
	}
}
