import { create } from 'zustand'
import type { ActivationStore } from '$/interfaces/stores'

export const useActivationStore = create<ActivationStore>((set) => ({
	heatmapOptionsOpen: false,
	mapPickerOpen: false,
	NotificationsOptionsOpen: false,
	sideMenuOpen: true,
	meteorologicStationSubMenuOpen: false,
	soilSensingSubMenuOpen: false,
	sensorTab: 'dashboard',
	setState(key, value) {
		set(() => ({ [key]: value }))
	},
	closeSubMenu(key) {
		set(() => {
			const reset = {
				meteorologicStationSubMenuOpen: false,
				soilSensingSubMenuOpen: false,
			}
			if (!key) return reset

			reset[key] = true

			return reset
		})
	},
}))
