import type { MeasurementMicroclimateGetResponse } from './responses/measurements'

export type PlotterAccessors = keyof Omit<
	MeasurementMicroclimateGetResponse,
	'sensor' | 'id' | 'timestamp'
>

export type Datum = string | number | Date

export type TimeRange = [Datum, Datum]

export interface FigureLayout extends Record<string, { range?: [Datum, Datum] }> {}

export type DataZoomEvent = {
	type: 'datazoom'
	batch?: Array<{
		dataZoomId?: string
		start?: number
		end?: number
		startValue?: number
		endValue?: number
		type?: string
		animation?: {
			easing?: string
			duration?: number
		}
	}>
}

export type LegendSelectChangedEvent = {
	selected?: Record<string, boolean>
}

export type ChartMeasurement = {
	timestamp: string | Date
}

export type GaugeRange = [number, number]

export type GaugeConfig = {
	range: GaugeRange
	title: string
	decimals?: number // Número de casas decimais exibidas no valor.
	splitNumber: number
}

export type Direction = {
	text: string
	shortText: string
	angle: number
	color: string
	cardinal: boolean
}
