import type { MeasurementEntity, SensorTypeGetEntity } from './entities'

export interface SensorsGetResponse {
	id: string
	sensor_number: number
	longitude: number
	latitude: number
	row_number: number
	block: string
	type: SensorTypeGetEntity
	lastMeasurement: MeasurementEntity | null
}
