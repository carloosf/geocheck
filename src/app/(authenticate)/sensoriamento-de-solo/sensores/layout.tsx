import type { ReactNode } from 'react'
import { Layout } from '$/components/Layout'

export default function SensorsLayout({
	children,
}: Readonly<{
	children: ReactNode
}>): ReactNode {
	return (
		<Layout title='Sensoriamento de solo' container='overflow-auto'>
			{children}
		</Layout>
	)
}
