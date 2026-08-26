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
	battery: number
	status: boolean
}

export interface SensorTypeGetEntity {
	id: number
	model: string
	weight: string
	inputVoltage: string
	maxConsumption: string
	protectionCategory: string
	outputSignal: string
	dimensions: string
	temperature: string
	moisture: string
	ph: string
	conductivity: string
	potassium: string
	nitrogen: string
	phosphorus: string
	datasheet: string
}
