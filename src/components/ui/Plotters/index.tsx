'use client'

import { LucideChartArea, LucideGauge } from 'lucide-react'
import { useState } from 'react'
import { Fullscreen } from '$/components/ui/Fullscreen'
import { PlotterECharts } from '$/components/ui/Plotters/Plotter/index'
import { useComponentSize } from '$/hooks/useComponentSize'
import type { TimeRange } from '$/interfaces/plotter'
import type { Accessors, Measurement } from '$/interfaces/responses/measurements'
import { CompassEcharts } from './Compass'
import { PlotterController } from './Controller'
import { GaugeECharts } from './Gauge'
import { tw } from './tw'

export function Plotters({
	xRange,
	accessor,
	title,
	unit,
	color,
	visibleData,
	onRangeChange,
	resetX,
}: {
	xRange?: TimeRange
	accessor: Accessors<Measurement>
	title: string
	unit: string
	color: string
	visibleData: Measurement[]
	onRangeChange: (range: TimeRange) => void
	resetX: () => void
}) {
	const { width, height, ref } = useComponentSize()
	const [angle, setAngle] = useState<number>(0)
	const [showChart, setShowChart] = useState(false)

	return (
		<div ref={ref} id='container' className={tw.container}>
			<Fullscreen title={String(accessor)}>
				<button type='button' className={tw.button} onClick={() => setShowChart((prev) => !prev)}>
					{showChart ? <LucideChartArea className='size-5' /> : <LucideGauge className='size-5' />}
				</button>
				{showChart ? (
					<PlotterECharts
						xRange={xRange}
						visibleData={visibleData}
						accessor={accessor}
						title={title}
						unit={unit}
						color={color}
						onRangeChange={onRangeChange}
						resetX={resetX}
					/>
				) : accessor !== 'angle' ? (
					<GaugeECharts
						accessor={accessor}
						unit={unit}
						color={color}
						angle={angle}
						width={width ? width : 500}
						height={height ? height : 400}
					/>
				) : (
					<CompassEcharts angle={(angle * 180) / Math.PI} />
				)}
				{showChart ? null : (
					<PlotterController visibleData={visibleData} accessor={accessor} setAngle={setAngle} />
				)}
			</Fullscreen>
		</div>
	)
}
