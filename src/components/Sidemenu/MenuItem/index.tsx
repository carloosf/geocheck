import type { HTMLAttributes, ReactNode } from 'react'
import { memo } from 'react'

export const MenuItem = memo(function MenuItem({
	children,
	...rest
}: Readonly<HTMLAttributes<HTMLDivElement>>): ReactNode {
	return (
		<div id='container' {...rest}>
			{children}
		</div>
	)
})
