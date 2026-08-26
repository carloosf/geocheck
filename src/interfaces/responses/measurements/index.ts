import type { MeasurementsSensorEntity } from './entities'

export interface BaseMeasurementGetResponse {
	id: number
	timestamp: Date
}
export interface MeasurementGetResponse extends BaseMeasurementGetResponse {
	temperature: string | null
	moisture: string | null
	conductivity: string | null
	nitrogen: string | null
	phosphorus: string | null
	potassium: string | null
	ph: string | null
	sensor: MeasurementsSensorEntity
}

export interface MeasurementMicroclimateGetResponse extends BaseMeasurementGetResponse {
	temperature: string | null
	angle: string | null
	velocity: string | null
	humidity: string | null
	counter: string | null
	internalTemperature: string | null
	sensor: MeasurementsSensorEntity
}

export type Measurement = MeasurementMicroclimateGetResponse & MeasurementGetResponse

export type Accessors<T extends Measurement> = keyof Omit<T, 'id' | 'timestamp' | 'sensor'>
