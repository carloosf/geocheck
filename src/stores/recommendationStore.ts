import { create } from 'zustand'
import type { RecommendationStore } from '$/interfaces/stores'

export const useRecommendationStore = create<RecommendationStore>((set) => ({
	recommendations: [],
	priority: [],
	pendency: [],
	setState(key, value) {
		set(() => ({ [key]: value }))
	},
}))
