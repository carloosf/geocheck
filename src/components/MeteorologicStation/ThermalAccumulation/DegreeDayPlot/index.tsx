'use client'

import type { EChartsInstance } from 'echarts-for-react'
import ReactEChartsCore from 'echarts-for-react/lib/core'
import { type Dispatch, type SetStateAction, useEffect, useState } from 'react'
import { useDegreeDayEChartsOptions } from '$/hooks/useDegreeDayEChartOptions'
import type { DataZoomEvent, TimeRange } from '$/interfaces/plotter'
import type { EvapotranspirationResponse } from '$/interfaces/responses/evapotranspiration'
import { echarts } from '$/lib/echarts/echarts'

type DegreeDayPlotProps = {
	xRange?: TimeRange
	visibleData: EvapotranspirationResponse[]
	ready: boolean
	setReady: Dispatch<SetStateAction<boolean>>
	onRangeChange: (range: [number, number]) => void
	resetX: () => void
}

export function DegreeDayECharts({
	xRange,
	visibleData,
	ready,
	setReady,
	onRangeChange,
	resetX,
}: DegreeDayPlotProps) {
	const [chartInstance, setChartInstance] = useState<EChartsInstance | null>(null)
	const { option } = useDegreeDayEChartsOptions({
		xRange,
		visibleData,
		resetX,
	})

	useEffect(() => {
		if (!chartInstance || !xRange) {
			return
		}

		chartInstance.dispatchAction({
			type: 'dataZoom',
			startValue: xRange[0],
			endValue: xRange[1],
		})
	}, [chartInstance, xRange])

	return (
		<div className='relative w-full h-100 rounded-lg border border-foreground-200 bg-white p-2'>
			<ReactEChartsCore
				echarts={echarts}
				option={option}
				notMerge={false}
				lazyUpdate
				style={{
					width: '100%',
					height: '100%',
					opacity: ready ? 1 : 0,
					transition: 'opacity 0.3s',
				}}
				onChartReady={(instance) => {
					setChartInstance(instance)
					setReady(true)
				}}
				onEvents={{
					datazoom: (event: DataZoomEvent) => {
						const zoom = event.batch?.[0]
						if (
							!zoom ||
							typeof zoom.start !== 'number' ||
							typeof zoom.end !== 'number' ||
							!visibleData.length
						) {
							return
						}
						const timestamps = visibleData.map((item) => new Date(item.timestamp).getTime())
						const min = timestamps[0]
						const max = timestamps[timestamps.length - 1]
						const start = min + ((max - min) * zoom.start) / 100
						const end = min + ((max - min) * zoom.end) / 100
						onRangeChange([start, end])
					},
				}}
			/>
		</div>
	)
}
