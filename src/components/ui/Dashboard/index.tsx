'use client'

import { type ReactNode, useCallback } from 'react'
import { Plotters } from '$/components/ui/Plotters'
import { useSyncedChartRanges } from '$/hooks/useSyncedChartRanges'
import type { ChartMeasurement, PlotterAccessors } from '$/interfaces/plotter'
import type { ConfigLimitsGetResponse } from '$/interfaces/responses/config'
import type { Measurement } from '$/interfaces/responses/measurements'

export function Dashboard({
	measurements,
	graphProps,
	className = 'relative size-full overflow-y-auto grid grid-cols-2 gap-4',
}: {
	measurements: NoInfer<Measurement[]>
	graphProps:
		| [
				keyof ConfigLimitsGetResponse,
				{
					title: string
					color: string
					unit: string
				},
		  ][]
		| [
				PlotterAccessors,
				{
					title: string
					color: string
					unit: string
				},
		  ][]
	className?: string
}): ReactNode {
	const getMeasurementX = useCallback((m: ChartMeasurement) => new Date(m.timestamp).getTime(), [])
	const { xRange, onRangeChange, resetX } = useSyncedChartRanges({
		getX: getMeasurementX,
		data: measurements,
	})

	return (
		<div className={className}>
			{graphProps.map((graph) => (
				<Plotters
					key={graph[0]}
					xRange={xRange}
					accessor={graph[0]}
					title={graph[1].title}
					color={graph[1].color}
					unit={graph[1].unit}
					visibleData={measurements}
					onRangeChange={onRangeChange}
					resetX={resetX}
				/>
			))}
		</div>
	)
}
