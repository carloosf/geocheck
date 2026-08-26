import { LucideWifiOff } from 'lucide-react'
import type { ReactNode } from 'react'
import { useSensorData } from '$/hooks/useSensorData'
import { SensorsListCard } from './Card'
import { ListMap } from './Map'
import { ListSkeleton } from './skeleton'
import { tw } from './tw'

export function SensorsList(): ReactNode {
	const { data: sensors = [], isLoading } = useSensorData()

	if (isLoading) {
		return <ListSkeleton />
	}

	return (
		<div className={tw.main}>
			<div className={tw.container}>
				{sensors.length ? (
					<div className={tw.cardsContainer}>
						{sensors.map((sensor) => (
							<SensorsListCard key={sensor.id} sensor={sensor} />
						))}
					</div>
				) : (
					<div className={`${tw.cardsContainer} ${tw.cardsContainerNotFound}`}>
						<div className={'flex flex-col justify-center items-center gap-1'}>
							<LucideWifiOff />
							<h4>Sensores indisponíveis</h4>
							<p className='text-foreground-400 text-sm text-center'>
								Não foi possível encontrar sensores. Por favor tente novamente mais tarde.
							</p>
						</div>
					</div>
				)}
			</div>
			<ListMap />
		</div>
	)
}
