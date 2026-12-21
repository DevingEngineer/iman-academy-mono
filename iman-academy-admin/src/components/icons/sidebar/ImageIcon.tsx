type ImageIconProps = React.SVGProps<SVGSVGElement>

export const ImageIcon = (props: ImageIconProps) => {
	return (
		<svg
			{...props}
			width='24'
			height='24'
			viewBox='0 0 24 24'
			fill='none'
			stroke='currentColor'
			strokeWidth='1.8'
			strokeLinecap='round'
			strokeLinejoin='round'
			xmlns='http://www.w3.org/2000/svg'
			aria-hidden='true'
		>
			<rect x='3' y='4' width='18' height='16' rx='2' />
			<circle cx='8.5' cy='9' r='1.5' />
			<path d='m3 16 5-4 4 4 4-6 5 5' />
		</svg>
	)
}
