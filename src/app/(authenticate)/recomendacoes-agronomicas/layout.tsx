import type { ReactNode } from 'react'
import { Layout } from '$/components/Layout'

export default function AgronomicRecommendantionLayout({
	children,
}: Readonly<{
	children: ReactNode
}>): ReactNode {
	return (
		<Layout title='Recomendações Agronômicas' container='relative items-center overflow-auto'>
			{children}
		</Layout>
	)
}
