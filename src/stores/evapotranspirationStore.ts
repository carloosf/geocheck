import { create } from 'zustand'
import type { EvapotranspirationStore } from '$/interfaces/stores'

export const useEvapotranspirationStore = create<EvapotranspirationStore>((set) => ({
	evapotranspiration: [],
	setState(key, value) {
		set(() => ({ [key]: value }))
	},
}))
