import {
	LucideCloudRainWind,
	LucideDroplets,
	LucideHeater,
	LucideRadius,
	LucideThermometer,
	LucideWind,
} from 'lucide-react'
import type { MeasurementMicroclimateGetResponse } from '$/interfaces/responses/measurements'

export function firstLastMicroclimate(
	measurementsMicroclimate: Array<MeasurementMicroclimateGetResponse>,
) {
	const firstItem = Object.entries(measurementsMicroclimate[0] ?? {})
		.filter((entry) => {
			const isId = entry[0] === 'id'
			const isTimestamp = entry[0] === 'timestamp'
			const isSensor = entry[0] === 'sensor'

			return !isId && !isTimestamp && !isSensor
		})
		.map((entry) => ({ title: entry[0], value: entry[1] }))

	const lastItem = Object.entries(
		measurementsMicroclimate[measurementsMicroclimate.length - 1] ?? {},
	)
		.filter((entry) => {
			const isId = entry[0] === 'id'
			const isTimestamp = entry[0] === 'timestamp'
			const isSensor = entry[0] === 'sensor'

			return !isId && !isTimestamp && !isSensor
		})
		.map((entry) => ({ title: entry[0], value: entry[1] }))

	return { firstItem, lastItem }
}

export function getIconList() {
	const iconList = {
		temperature: LucideThermometer,
		angle: LucideRadius,
		counter: LucideCloudRainWind,
		humidity: LucideDroplets,
		velocity: LucideWind,
		internalTemperature: LucideHeater,
	}

	return iconList
}
