import { create } from 'zustand'
import type { LimitStore } from '$/interfaces/stores'

export const useLimitsStore = create<LimitStore>((set) => ({
	temperatureMin: '',
	temperatureMax: '',
	moistureMin: '',
	moistureMax: '',
	conductivityMin: '',
	conductivityMax: '',
	phMin: '',
	phMax: '',
	phosphorusMin: '',
	phosphorusMax: '',
	nitrogenMin: '',
	nitrogenMax: '',
	potassiumMin: '',
	potassiumMax: '',
	angleMin: '',
	angleMax: '',
	velocityMin: '',
	velocityMax: '',
	humidityMin: '',
	humidityMax: '',
	counterMin: '',
	counterMax: '',
	internalTemperatureMin: '',
	internalTemperatureMax: '',
	setState(key, value) {
		set(() => ({ [key]: value }))
	},
}))
