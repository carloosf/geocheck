import type { MeasurementGetResponse } from '$/interfaces/responses/measurements'
import type { MeasurementStore } from '$/interfaces/stores'

function getDistance(lat1: number, lng1: number, lat2: number, lng2: number) {
	const R = 6371e3 // Raio da Terra em metros
	const toRad = (x: number) => (x * Math.PI) / 180
	const dLat = toRad(lat2 - lat1)
	const dLng = toRad(lng2 - lng1)
	const a =
		Math.sin(dLat / 2) * Math.sin(dLat / 2) +
		Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
	const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
	return R * c
}

export function computeAverageAt(
	coordinate: number[],
	data: MeasurementGetResponse[],
	key: MeasurementStore['sensorMode'],
	radiusMeters = 100,
) {
	const [lng, lat] = coordinate
	const pointsInRadius = data.filter((d) => {
		const dist = getDistance(lat, lng, d.sensor.latitude, d.sensor.longitude)
		return dist <= radiusMeters
	})
	if (pointsInRadius.length === 0) return 0
	const sum = pointsInRadius.reduce((acc, d) => acc + Number(d[key]), 0)
	return sum / pointsInRadius.length
}
