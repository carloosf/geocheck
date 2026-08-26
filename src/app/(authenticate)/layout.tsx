import type { ReactNode } from 'react'
import { Initializer } from '$/components/Initializer'
import { SideMenu } from '$/components/Sidemenu'

export default function AuthenticateLayout({
	children,
}: Readonly<{
	children: ReactNode
}>): ReactNode {
	const socketURL = process.env.SECRET_WS

	return (
		<main className='w-full flex flex-row no-scrollbar::-webkit-scrollbar'>
			<SideMenu socketURL={socketURL} />
			<Initializer />
			{children}
		</main>
	)
}
