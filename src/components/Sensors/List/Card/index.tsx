import type { ReactNode } from 'react'
import type { SensorsGetResponse } from '$/interfaces/responses/sensors'
import { useSensorsStore } from '$/stores/sensorStore'
import { getColor } from '$/utils/generateColors'
import { tw } from './tw'

export function SensorsListCard({
	className,
	sensor,
}: Readonly<{
	sensor: SensorsGetResponse
	className?: string
}>): ReactNode {
	const { selectedSensorId, setSelectedSensorId } = useSensorsStore()

	return (
		<button
			type='button'
			className={`${tw.container} ${className} ${
				sensor.id === selectedSensorId ? 'bg-white' : 'bg-foreground-100'
			}`}
			onClick={() => {
				setSelectedSensorId(sensor.id)
			}}
		>
			<div className={`${tw.status} ${getColor(sensor)}`} />
			<div className='w-8/10 flex flex-col items-start'>
				<p
					className={`${tw.title} text-left`}
				>{`Sensor ${sensor.sensor_number} (Fila ${sensor.row_number} Bloco ${sensor.block})`}</p>
				<p className={tw.subtitles}>{`lon: ${sensor.longitude} lat: ${sensor.latitude}`}</p>
			</div>
		</button>
	)
}
