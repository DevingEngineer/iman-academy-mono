import { useAuthStore } from '../store/auth'

export const useCurrentUser = () => {
	const user = useAuthStore((state) => state.user)
	const email = useAuthStore((state) => state.email)
	const role = useAuthStore((state) => state.role)

	const displayEmail = user?.email || email
	const displayName = user?.userName || displayEmail || 'Пользователь'

	return {
		user,
		role,
		displayName,
		displayEmail,
	}
}
