import { create } from 'zustand'
import type { PhenologicalStageStore } from '$/interfaces/stores'

export const usePhenologicalStageStore = create<PhenologicalStageStore>((set) => ({
	phenologicalStage: '',
	phenologicalStages: [],
	setState(key, value) {
		set(() => ({ [key]: value }))
	},
}))
