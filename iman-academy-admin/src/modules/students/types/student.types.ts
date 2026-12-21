import type { UserDto } from '@/src/types'

export type StudentStatus = 'active' | 'blocked' | 'unknown'

export type Student = Pick<
	UserDto,
	'userId' | 'fullName' | 'email' | 'createdAt'
> & {
	avatarUrl?: string | null
	coursesCount?: number | null
	status?: StudentStatus | null
}
