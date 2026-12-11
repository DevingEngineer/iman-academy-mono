import { Avatar } from './Avatar'

type UserIdentityProps = {
	name: string
	email?: string | null
	avatarUrl?: string | null
}

export const UserIdentity = ({ name, email, avatarUrl }: UserIdentityProps) => (
	<div className='flex items-center gap-3'>
		<Avatar name={name} src={avatarUrl} size='sm' />

		<div className='min-w-0'>
			<p className='supporting font-medium'>{name || '—'}</p>

			{email && (
				<p className='caption mt-1 break-all text-color_text_secondary'>
					{email}
				</p>
			)}
		</div>
	</div>
)
