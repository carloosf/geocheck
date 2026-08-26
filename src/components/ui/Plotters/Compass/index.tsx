'use client'

import dynamic from 'next/dynamic'
import { useEChartsCompassOption } from '$/hooks/useEChartsCompassOption'

const ReactECharts = dynamic(() => import('echarts-for-react'), {
	ssr: false,
})

export function CompassEcharts({ angle }: { angle: number }) {
	const option = useEChartsCompassOption(angle)
	return (
		<ReactECharts
			option={option}
			style={{
				width: '100%',
				height: '100%',
				minWidth: 0,
				minHeight: 0,
			}}
			opts={{
				renderer: 'svg',
			}}
			notMerge={false}
			lazyUpdate={false}
		/>
	)
}
