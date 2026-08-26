import type { ReactNode } from 'react'
import { tw } from './tw'

export function Layout({
	title,
	container = '',
	children,
}: Readonly<{ title: string; container?: string; children: ReactNode }>): ReactNode {
	return (
		<div className={`${tw.container} ${container}`}>
			<div className={`${tw.header}`}>
				<div className='flex flex-col'>
					<h1 className={`${tw.title}`}>{title}</h1>
				</div>
			</div>
			{children}
		</div>
	)
}
