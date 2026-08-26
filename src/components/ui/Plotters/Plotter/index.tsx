'use client'

import ReactEChartsCore from 'echarts-for-react/lib/core'
import type { ReactNode } from 'react'
import { Repeater } from '$/components/ui/Repeater/Repeater'
import { useEChartsPlotterOptions } from '$/hooks/useEChartsPlotterOptions'
import type { DataZoomEvent, TimeRange } from '$/interfaces/plotter'
import type { Accessors, Measurement } from '$/interfaces/responses/measurements'
import { echarts } from '$/lib/echarts/echarts'

export function PlotterECharts<T extends Measurement>({
	xRange,
	visibleData,
	accessor,
	title,
	unit,
	color,
	onRangeChange,
	resetX,
}: Readonly<{
	xRange?: TimeRange
	accessor: Accessors<T>
	visibleData: T[]
	title: string
	unit: string
	color: string
	onRangeChange: (range: TimeRange) => void
	resetX: () => void
}>): ReactNode {
	const { option, showLegend, markLineData, lastUserRange, setChartInstance } =
		useEChartsPlotterOptions({
			accessor,
			color,
			resetX,
			title,
			unit,
			visibleData,
			xRange,
		})

	return (
		<div className='relative bg-white flex justify-center items-center w-full h-full min-h-105'>
			<ReactEChartsCore
				echarts={echarts}
				option={option}
				notMerge={false}
				lazyUpdate
				style={{
					width: '100%',
					height: '100%',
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
						const range: TimeRange = [start, end]
						lastUserRange.current = range
						onRangeChange(range)
					},
				}}
				onChartReady={setChartInstance}
			/>

			{markLineData.length > 0 && showLegend && (
				<div className='absolute border rounded-lg bg-white flex flex-col gap-2.5 top-12 left-25 p-2 z-10'>
					<div className='flex flex-row gap-2.5 items-center'>
						<div className='w-20 flex flex-row justify-evenly'>
							<Repeater times={10}>
								{(key) => (
									<div key={key} className='w-full flex flex-row justify-evenly'>
										<div className='w-1.5 h-0.5 mr-px bg-red-600' />
									</div>
								)}
							</Repeater>
						</div>
						<p>Limite máximo</p>
					</div>
					<div className='flex flex-row gap-2.5 items-center'>
						<div className='w-20 border rounded-full border-red-600 border-dashed' />
						<p>Limite mínimo</p>
					</div>
				</div>
			)}
		</div>
	)
}
