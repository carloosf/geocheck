'use client'

import { ButtonAction } from '$/components/ui/Button/Action'
import { useActivationStore } from '$/stores/activationStore'
import { useSensorsStore } from '$/stores/sensorStore'
import { tw } from './tw'

export function Tabs() {
	const { sensorTab, setState } = useActivationStore()
	const { selectedSensorId } = useSensorsStore()

	return (
		<div className={tw.tabs} id='tabs'>
			<ButtonAction
				title='Dashboard'
				onClick={() => {
					setState('sensorTab', 'dashboard')
				}}
				disabled={sensorTab === 'dashboard' || !selectedSensorId}
			/>
			<ButtonAction
				title='Histórico'
				onClick={() => {
					setState('sensorTab', 'historic')
				}}
				disabled={sensorTab === 'historic' || !selectedSensorId}
			/>
			<ButtonAction
				title='Datasheet'
				onClick={() => {
					setState('sensorTab', 'datasheet')
				}}
				disabled={sensorTab === 'datasheet' || !selectedSensorId}
			/>
		</div>
	)
}
