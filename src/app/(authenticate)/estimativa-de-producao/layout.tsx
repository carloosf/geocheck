import type { ReactNode } from 'react'
import { Layout } from '$/components/Layout'

export default function AgronomicRecommendantionLayout({
	children,
}: Readonly<{
	children: ReactNode
}>): ReactNode {
	return (
		<Layout title='Estimativa de Produção' container='relative items-center overflow-auto'>
			{children}
		</Layout>
	)
}
