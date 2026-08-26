'use client'

import type { ReactNode } from 'react'
import { tw } from './tw'

export function QuantityBox({
	children,
	title,
	quantity,
	color,
}: Readonly<{ children: ReactNode; title: string; quantity: string | number; color: string }>) {
	return (
		<div id='container' className={`${tw.container}`}>
			<div id='iconContainer' className={`${tw.iconContainer} ${color}`}>
				{children}
			</div>
			<div id='infoContainer' className={`${tw.infoContainer}`}>
				<p id='title' className={`${tw.title}`}>
					{title}
				</p>
				<span id='quantity' className={`${tw.quantity}`}>
					{quantity}
				</span>
			</div>
		</div>
	)
}
