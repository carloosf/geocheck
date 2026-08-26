import type { ReactNode } from 'react'
import { Layout } from '$/components/Layout'

export default function MeteorologicStationMicroWeatherLayout({
	children,
}: Readonly<{ children: ReactNode }>): ReactNode {
	return <Layout title='Estação meteorológica'>{children}</Layout>
}
