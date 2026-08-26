import type { Metadata } from 'next'
import { Sen } from 'next/font/google'
import type { ReactNode } from 'react'
import './global.css'
import { ReactQueryProvider } from '$/providers/reactQueryProvider'

const sen = Sen({
	weight: ['400', '500', '600', '700', '800'],
	subsets: ['latin'],
})

export const metadata: Metadata = {
	title: {
		template: '%s | Agricultura de precisão',
		default: 'Agricultura de precisão',
	},
	description:
		'Saiba sobre o sensoriamento de solo, estimativa de produção, dados da estação meteorológica e muito mais...',
}

export default function GlobalLayout({
	children,
}: Readonly<{
	children: ReactNode
}>): ReactNode {
	return (
		<html lang='pt-BR' className='w-dvw h-dvh'>
			<head>
				<meta name='viewport' content='width=device-width, initial-scale=1.0' />
			</head>
			<body className={`w-dvw h-dvh ${sen.className} overflow-x-hidden`}>
				<ReactQueryProvider>{children}</ReactQueryProvider>
			</body>
		</html>
	)
}
