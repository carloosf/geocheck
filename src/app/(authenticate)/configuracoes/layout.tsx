import type { ReactNode } from 'react'
import { Layout } from '$/components/Layout'

export default function ConfiguracoesLayout({
	children,
}: Readonly<{
	children: ReactNode
}>): ReactNode {
	return <Layout title='Configurações'>{children}</Layout>
}
