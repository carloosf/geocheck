import { useCallback } from 'react'
import { useProductionEstimateStore } from '$/stores/productionEstimateStore'

export function useReplaceVideoURL() {
	const videoUrl = useProductionEstimateStore((s) => s.videoUrl)
	const setState = useProductionEstimateStore((s) => s.setState)
	const replaceVideoURL = useCallback(
		(video: File | string | null) => {
			if (videoUrl) {
				URL.revokeObjectURL(videoUrl)
			}

			if (!video) {
				setState('videoUrl', video)
				return
			}

			const nextURL = typeof video === 'string' ? video : URL.createObjectURL(video)
			setState('videoUrl', nextURL)
		},
		[videoUrl, setState],
	)

	return { replaceVideoURL }
}
