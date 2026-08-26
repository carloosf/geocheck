import type { ReactNode } from 'react'
import { Layout } from '$/components/Layout'

export default function SoilAnalysisLayout({
	children,
}: Readonly<{
	children: ReactNode
}>): ReactNode {
	return <Layout title='Análise de solo'>{children}</Layout>
}
