import type { ReactNode } from 'react'

export function Filter({
	className = '',
	onClick,
}: Readonly<{
	className?: string
	onClick?: () => void
}>): ReactNode {
	return (
		<svg
			className={className}
			xmlns='http://www.w3.org/2000/svg'
			width='16'
			height='16'
			viewBox='0 0 16 16'
			fill='none'
			onClick={() => {
				onClick?.()
			}}
			onKeyDown={(e) => {
				e.key === 'Enter' ? onClick?.() : null
			}}
		>
			<title>Opções</title>
			<path
				d='M9.11324 4.93806L13.3137 4.93806'
				stroke='black'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<path
				d='M7.23975 11.3998L3.03927 11.3998'
				stroke='black'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<path
				fillRule='evenodd'
				clipRule='evenodd'
				d='M10.1825 11.4358C10.1825 12.2996 10.888 13 11.7579 13C12.6279 13 13.3334 12.2996 13.3334 11.4358C13.3334 10.5721 12.6279 9.87166 11.7579 9.87166C10.888 9.87166 10.1825 10.5721 10.1825 11.4358Z'
				stroke='black'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<path
				fillRule='evenodd'
				clipRule='evenodd'
				d='M2.66665 4.96417C2.66665 5.82794 3.37154 6.52834 4.24153 6.52834C5.11206 6.52834 5.8175 5.82794 5.8175 4.96417C5.8175 4.1004 5.11206 3.4 4.24153 3.4C3.37154 3.4 2.66665 4.1004 2.66665 4.96417Z'
				stroke='black'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	)
}
