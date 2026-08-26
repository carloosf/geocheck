'use client'

import type { ReactNode } from 'react'
import { tw } from './tw'

export function ButtonAction({
	children,
	className = tw,
	onClick,
	title,
	disabled = false,
}: Readonly<{
	children?: ReactNode
	className?: {
		container: string
	}
	onClick: () => void
	title?: string
	disabled?: boolean
}>): ReactNode {
	return (
		<button
			disabled={disabled}
			type='button'
			className={className.container ?? tw.container}
			onClick={(event) => {
				event.stopPropagation()
				onClick()
			}}
		>
			{children}
			{title ? <p className={tw.text}>{title}</p> : null}
		</button>
	)
}
