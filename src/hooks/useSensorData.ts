import { useQuery } from '@tanstack/react-query'
import type { SensorsGetResponse } from '$/interfaces/responses/sensors'
import { useSensorsStore } from '$/stores/sensorStore'

export function useSensorData() {
	const { selectedSensorId, setSelectedSensorId } = useSensorsStore()
	const getSensorData = async () => {
		const response = await fetch('/api/sensors')

		if (!response.ok) {
			throw new Error(`Erro HTTP: ${response.status}`)
		}

		const body: SensorsGetResponse[] = await response.json()

		if (!selectedSensorId) setSelectedSensorId(body[0]?.id)
		return body
	}

	return useQuery({
		queryKey: ['sensors'],
		queryFn: getSensorData,
		placeholderData: [],
		refetchInterval: 1000 * 60 * 15, //15 minutos
	})
}
