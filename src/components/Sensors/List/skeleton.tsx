import type { ReactNode } from 'react'
import type { SensorsGetResponse } from '$/interfaces/responses/sensors'
import { SensorsListCard } from './Card'
import { tw } from './tw'

export function ListSkeleton(): ReactNode {
	const skeletonSensorsListCard: SensorsGetResponse[] = Array.from(Array(20), (_, i) => ({
		id: String(i),
		block: '0',
		latitude: 0,
		longitude: 0,
		row_number: 0,
		sensor_number: 0,
		type: {
			conductivity: '',
			dimensions: '',
			moisture: '',
			id: 1,
			inputVoltage: '',
			maxConsumption: '',
			model: '',
			nitrogen: '',
			outputSignal: '',
			ph: '',
			phosphorus: '',
			potassium: '',
			protectionCategory: '',
			temperature: '',
			weight: '',
			datasheet: '',
		},
		lastMeasurement: null,
	}))
	return (
		<div className={tw.main}>
			<div className={tw.container}>
				<div className={tw.cardsContainer}>
					{skeletonSensorsListCard.map((sensor) => (
						<SensorsListCard key={sensor.id} className={'animate-pulse'} sensor={sensor} />
					))}
				</div>
			</div>
			<div className={tw.mapContainer}>
				<div className='size-full bg-foreground-200 animate-pulse' />
			</div>
		</div>
	)
}
