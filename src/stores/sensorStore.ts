import { create } from 'zustand'
import type { SensorsStore } from '$/interfaces/stores'

export const useSensorsStore = create<SensorsStore>((set) => ({
	sensors: [],
	selectedSensorId: undefined,
	sensorsLoaded: false,
	setSensors(value) {
		set(() => ({
			sensors: value,
			selectedSensorId: value[0]?.id,
			sensorsLoaded: true,
		}))
	},
	setSelectedSensorId(value) {
		set(() => ({ selectedSensorId: value }))
	},
	resetSensorsLoaded() {
		set(() => ({ sensorsLoaded: false, selectedSensorId: undefined }))
	},
}))
