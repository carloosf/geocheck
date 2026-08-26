import type { SensorsGetResponse } from '$/interfaces/responses/sensors'

export function markersColors(
	sensor: SensorsGetResponse,
	selectedSensorId?: string,
): string | undefined {
	if (sensor.id === selectedSensorId) {
		return 'text-blue-600/70 z-50'
	}

	const status = sensor.lastMeasurement?.status ? sensor.lastMeasurement.battery : undefined

	if (!status) return 'text-gray-500/70 z-10'
	switch (true) {
		case status <= 30:
			return 'text-red-500/70 z-20'
		case status <= 60:
			return 'text-yellow-400/70 z-30'
		case status <= 100:
			return 'text-green-500/70 z-40'
		default:
			break
	}
}

export function getColor(sensor: SensorsGetResponse) {
	const status = sensor.lastMeasurement?.status ? sensor.lastMeasurement.battery : undefined

	if (!status) return 'bg-gray-500'
	switch (true) {
		case status <= 30:
			return 'bg-red-500'
		case status <= 60:
			return 'bg-yellow-400'
		case status <= 100:
			return 'bg-green-500'
		default:
			break
	}
}
