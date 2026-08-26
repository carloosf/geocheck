'use client'

import { type ReactNode, useState } from 'react'
import { ButtonStandard } from '$/components/ui/Button/Standard'
import type { SensorMode } from '$/interfaces/stores'
import { useActivationStore } from '$/stores/activationStore'
import { useMeasurementsStore } from '$/stores/measurementStore'
import { tw } from './tw'

export function HeatmapMenuOption(): ReactNode {
	const { setState } = useMeasurementsStore()
	const { heatmapOptionsOpen, setState: setHeatmapOptionsOpen } = useActivationStore()
	const [sensorMode, setSensorMode] = useState<SensorMode>('temperature')
	const [day, setDay] = useState('')
	const [hour, setHour] = useState('')

	const selectFilters: () => Promise<void> = async () => {
		setState('day', day)
		setState('hour', hour)
		setState('sensorMode', sensorMode)
		setHeatmapOptionsOpen('heatmapOptionsOpen', false)
	}

	return (
		<div dir='rtl' className={`${heatmapOptionsOpen ? '' : 'invisible'} ${tw.container}`}>
			<div dir='ltr' className={`${heatmapOptionsOpen ? 'w-3/10 min-w-78' : 'w-0'} ${tw.sidemenu}`}>
				<div
					className={`${heatmapOptionsOpen ? '' : 'hidden'} flex flex-col justify-start gap-2.5`}
				>
					<div className={tw.inputSection}>
						<p className={tw.inputLabel}>Sensor</p>
						<div className={tw.selector}>
							<select
								className='w-full outline-none'
								name='sensorMode'
								id='sensorMode'
								onChange={(e) => {
									setSensorMode(e.target.value as SensorMode)
								}}
								value={sensorMode}
							>
								<option value='' disabled>
									Selecione o tipo de dado
								</option>
								<option value='temperature'>Temperatura</option>
								<option value='moisture'>Umidade</option>
								<option value='ph'>{'Grau de acidez (pH)'}</option>
								<option value='nitrogen'>Nitrogênio</option>
								<option value='phosphorus'>Fósforo</option>
								<option value='potassium'>Potássio</option>
							</select>
						</div>
					</div>
					<div className={tw.inputSection}>
						<p className={tw.inputLabel}>Data e Hora</p>
						<div className='w-full flex flex-row justify-between items-center'>
							<input
								className={tw.input}
								type='date'
								name='day'
								id='day'
								value={day}
								onChange={(e) => {
									setDay(e.target.value)
								}}
							/>
							<input
								className={tw.input}
								type='time'
								step={3600}
								name='hour'
								id='hour'
								value={hour}
								onChange={(e) => {
									setHour(e.target.value)
								}}
							/>
						</div>
					</div>
				</div>
				<div className={`${heatmapOptionsOpen ? '' : 'hidden'} ${tw.buttonContainer}`}>
					<ButtonStandard onClick={selectFilters} disabled={!sensorMode}>
						Selecionar
					</ButtonStandard>
				</div>
			</div>
			<button
				aria-label='close out'
				type='button'
				className={`${heatmapOptionsOpen ? 'w-full' : 'w-0'} ${tw.menuBackground}`}
				onClick={() => {
					setHeatmapOptionsOpen('heatmapOptionsOpen', false)
				}}
				onKeyUp={(e) => {
					if (e.key === 'Enter') {
						setHeatmapOptionsOpen('heatmapOptionsOpen', false)
					}
				}}
			/>
		</div>
	)
}
