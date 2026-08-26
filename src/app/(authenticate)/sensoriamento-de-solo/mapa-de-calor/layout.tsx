import type { ReactNode } from 'react'
import { HeatmapMenuOption } from '$/components/Heatmap/MenuOption'
import { Layout } from '$/components/Layout'

export default function HeatmapLayout({
	children,
}: Readonly<{
	children: ReactNode
}>): ReactNode {
	return (
		<div className={'w-full h-dvh flex flex-row justify-start'}>
			<Layout title={'Sensoriamento de solo'}>{children}</Layout>
			<HeatmapMenuOption />
		</div>
	)
}
