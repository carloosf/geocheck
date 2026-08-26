import { useQuery } from '@tanstack/react-query'
import type { Measurement } from '$/interfaces/responses/measurements'

export function useMeasurementData({
	sensorId,
	day,
	hour,
}: {
	sensorId?: string
	day?: string
	hour?: string
}) {
	const getMeasureData = async () => {
		const sensorIdQuery = sensorId ? `sensorId=${sensorId}` : ''
		const dayQuery = day ? `day=${day}` : ''
		const hourQuery = hour ? `hour=${hour}` : ''

		const response = await fetch(
			`/api/heatmap/measurements?${sensorIdQuery}&${dayQuery}&${hourQuery}`,
		)

		if (!response.ok) {
			throw new Error(`Erro HTTP: ${response.status}`)
		}

		const body: Measurement[] = await response.json()

		return body
	}

	return useQuery({
		queryKey: ['measurements', sensorId, day, hour],
		queryFn: () => getMeasureData(),
		placeholderData: [],
		refetchInterval: 1000 * 60 * 15, //15 minutos
		staleTime: 1000 * 60 * 15,
	})
}
