'use client'

import dynamic from 'next/dynamic'
import { useEChartsGaugeOpitons } from '$/hooks/useEChartsGaugeOpitons'
import type { Accessors, Measurement } from '$/interfaces/responses/measurements'

const ReactECharts = dynamic(() => import('echarts-for-react'), {
	ssr: false,
})

export function GaugeECharts({
	accessor,
	unit,
	color,
	angle,
}: {
	accessor: Exclude<Accessors<Measurement>, 'angle'>
	unit: string
	color: string
	angle: number
	width: number
	height: number
}) {
	const option = useEChartsGaugeOpitons({ accessor, unit, color, angle })

	return (
		<ReactECharts
			option={option}
			style={{
				width: '100%',
				height: '100%',
			}}
			opts={{
				renderer: 'canvas',
			}}
			notMerge
		/>
	)
}
