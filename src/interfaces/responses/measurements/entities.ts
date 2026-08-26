export interface MeasurementsSensorEntity {
	id: number
	latitude: number
	longitude: number
	sensor_number: number
}

export interface MeasurementEntity {
	id: number
	timestamp: Date
	temperature: string | null
	moisture: string | null
	conductivity: string | null
	nitrogen: string | null
	phosphorus: string | null
	potassium: string | null
	ph: string | null
}
