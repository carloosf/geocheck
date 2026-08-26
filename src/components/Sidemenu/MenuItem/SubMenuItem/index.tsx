import type { HTMLAttributes, ReactNode } from 'react'

export function SubMenuItem({
	children,
	...rest
}: Readonly<HTMLAttributes<HTMLDivElement>>): ReactNode {
	return (
		<div id='container' {...rest}>
			{children}
		</div>
	)
}
