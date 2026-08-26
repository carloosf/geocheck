import { LucideServerOff } from 'lucide-react'
import { DateTime } from 'luxon'
import { type ReactNode, useEffect } from 'react'
import { Dashboard } from '$/components/ui/Dashboard'
import { soloSensorsMetadata } from '$/constants/echarts'
import { useMeasurementData } from '$/hooks/useMeasurementData'
import { useSensorData } from '$/hooks/useSensorData'
import { useUpdateLimits } from '$/hooks/useUpdateLimits'
import type { ConfigLimitsGetResponse } from '$/interfaces/responses/config'
import { useActivationStore } from '$/stores/activationStore'
import { useSensorsStore } from '$/stores/sensorStore'
import { Tabs } from '../Tabs'
import { Datasheet } from './Datasheet'
import { Historic } from './Historic'
import { PageSkeleton } from './skeleton'
import { tw } from './tw'

const soloSensorGraphsProps = Object.entries(soloSensorsMetadata) as [
	keyof ConfigLimitsGetResponse,
	{
		title: string
		color: string
		unit: string
	},
][]

export function SensorsPageContent(): ReactNode {
	const { selectedSensorId } = useSensorsStore()
	const { data: sensors = [], isLoading } = useSensorData()
	const { sensorTab, setState: setTab } = useActivationStore()
	const sensor = sensors.find((sensor) => sensor.id === selectedSensorId)
	const updateLimits = useUpdateLimits()
	const { data: soloSensorMeasurements = [] } = useMeasurementData({ sensorId: selectedSensorId })

	useEffect(() => {
		updateLimits()
	}, [updateLimits])

	useEffect(() => {
		if (sensor) {
			if (!sensor.lastMeasurement?.timestamp) {
				setTab('sensorTab', 'datasheet')
			}
		}
	}, [sensor, setTab])

	if (isLoading) {
		return <PageSkeleton />
	}

	return (
		<div className={tw.page} id='page'>
			{sensor ? (
				<>
					<h3 className={tw.title} id='title'>{`Sensor ${sensor?.sensor_number}`}</h3>
					<Tabs />
					<div className='flex flex-row justify-between' id='info'>
						<p id='status'>
							<strong className={tw.stats}>Status:</strong>
							{sensor?.lastMeasurement?.status ? 'On' : 'Off'}
						</p>
						<p id='battery'>
							<strong className={tw.stats}>Nível de bateria:</strong>
							{`${sensor?.lastMeasurement?.battery ?? 'N/A'}%`}
						</p>
						<p id='timestamp'>
							<strong className={tw.stats}>Última medição:</strong>
							{sensor?.lastMeasurement?.timestamp
								? DateTime.fromISO(`${sensor?.lastMeasurement?.timestamp}`).toFormat(
										'dd/MM/yyyy - HH:mm',
									)
								: 'N/A'}
						</p>
					</div>
					<div className={tw.tabsContainer} id='tabsContainer'>
						<div className={tw.tabsPage} id='tabsPage'>
							{sensorTab === 'dashboard' && (
								<Dashboard
									measurements={soloSensorMeasurements}
									graphProps={soloSensorGraphsProps}
									className={tw.dashboard}
								/>
							)}
							{sensorTab === 'historic' && <Historic />}
							{sensorTab === 'datasheet' && <Datasheet sensor={sensor} />}
						</div>
					</div>
				</>
			) : (
				<div className='size-full border-3 border-foreground-200 border-dashed flex flex-col justify-center items-center gap-4'>
					<LucideServerOff className='size-16 text-foreground-400' />
					<h3 className='text-xl font-semibold'>Dados Inacessíveis</h3>
					<p className='text-foreground-500 text-center w-8/10'>
						Não foi possível carregar as informações do sensor.
					</p>
				</div>
			)}
		</div>
	)
}
