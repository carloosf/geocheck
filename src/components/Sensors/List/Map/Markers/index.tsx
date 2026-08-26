import { LucidePodcast } from 'lucide-react'
import type { ReactNode } from 'react'
import { useSensorData } from '$/hooks/useSensorData'
import { useSensorsStore } from '$/stores/sensorStore'
import { markersColors } from '$/utils/generateColors'
import { GenerateMarker } from '$/utils/generateMarker'

export function ListMapMarkers(): ReactNode {
	const { selectedSensorId, setSelectedSensorId } = useSensorsStore()
	const { data: sensors = [] } = useSensorData()

	return (
		<>
			{sensors.map((sensor) => (
				<GenerateMarker
					key={`id:${sensor.id},selected:${selectedSensorId}`}
					latitude={sensor.latitude}
					longitude={sensor.longitude}
					onClick={() => {
						setSelectedSensorId(sensor.id)
					}}
					className={`${markersColors(sensor, selectedSensorId)}`}
				>
					<LucidePodcast
						className={`cursor-pointer rounded-full bg-white/50 ${markersColors(
							sensor,
							selectedSensorId,
						)}`}
					/>
				</GenerateMarker>
			))}
		</>
	)
}
