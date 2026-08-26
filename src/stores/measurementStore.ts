import { create } from 'zustand'
import type { MeasurementStore } from '$/interfaces/stores'

export const useMeasurementsStore = create<MeasurementStore>((set) => ({
	sensorMode: 'temperature',
	day: '',
	hour: '',
	setState(key, value) {
		set(() => ({ [key]: value }))
	},
}))
