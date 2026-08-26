import type { RefObject } from 'react'
import { create } from 'zustand'
import type { ProductionEstimateStore } from '$/interfaces/stores'

export const useProductionEstimateStore = create<ProductionEstimateStore>((set) => ({
	//States
	countSensitivity: 'padrao',
	currentStep: 1,
	draggedPointId: null,
	file: null,
	frameUrl: null,
	hoverPoint: null,
	isExtracting: false,
	isPolygonClosed: false,
	isPreviewFrameLoading: false,
	isPreviewScrubbing: false,
	notice: null,
	points: [],
	previewFramePosition: 0,
	previewThumbnailUrl: null,
	previewVideoDurationS: null,
	result: null,
	videoUrl: null,

	//Refs
	isPreviewScrubbingRef: { current: false },
	previewThumbnailRequestIdRef: { current: 0 },
	queuedPreviewThumbnailPositionRef: { current: null },
	previewVideoRef: { current: null },

	//Actions
	setState(key, value) {
		set(() => ({ [key]: value }))
	},
	updateRef(key, value) {
		useProductionEstimateStore.getState()[key].current = value
	},
	incrementRef(key) {
		const ref: RefObject<number> = useProductionEstimateStore.getState()[key]

		ref.current += 1

		return ref.current
	},
	setPreviewScrubbing(nextValue) {
		const store = useProductionEstimateStore.getState()
		store.updateRef('isPreviewScrubbingRef', nextValue)
		if (!nextValue) {
			store.updateRef('queuedPreviewThumbnailPositionRef', null)
			store.incrementRef('previewThumbnailRequestIdRef')
		}
		set(() => ({ isPreviewScrubbing: nextValue }))
	},
}))
