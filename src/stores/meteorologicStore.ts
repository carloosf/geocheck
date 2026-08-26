import { create } from 'zustand'
import type { MeteorologicStore } from '$/interfaces/stores'

export const useMeteorologicStore = create<MeteorologicStore>((set) => ({
	coordinates: {
		lng: Number(process.env.NEXT_PUBLIC_INIT_LONGITUDE),
		lat: Number(process.env.NEXT_PUBLIC_INIT_LATITUDE),
	},
	setState(key, value) {
		set(() => ({ [key]: value }))
	},
}))
