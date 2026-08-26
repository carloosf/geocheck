import type { ReactNode } from 'react'
import { tw } from './tw'

export function InfoBox({
	children,
	title,
	value,
}: Readonly<{
	children: ReactNode
	title: string
	value: number | string
}>) {
	return (
		<div className={tw.container}>
			{children}
			<span className={tw.value}>{value}</span>
			<span className={tw.title}>{title}</span>
		</div>
	)
}
