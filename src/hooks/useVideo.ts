import { type RefObject, useCallback, useEffect } from 'react'
import { drawAnnotatedOverlay } from '$/lib/video/overlay'
import { useProductionEstimateStore } from '$/stores/productionEstimateStore'

export function useVideo({
	resultCanvasRef,
	resultVideoRef,
}: {
	resultVideoRef: RefObject<HTMLVideoElement | null>
	resultCanvasRef: RefObject<HTMLCanvasElement | null>
}) {
	const points = useProductionEstimateStore((s) => s.points)
	const result = useProductionEstimateStore((s) => s.result)
	const videoUrl = useProductionEstimateStore((s) => s.videoUrl)

	const drawResultOverlay = useCallback(() => {
		const video = resultVideoRef.current
		const canvas = resultCanvasRef.current
		if (!video || !canvas || !result) {
			return
		}

		const rect = video.getBoundingClientRect()
		if (rect.width <= 0 || rect.height <= 0) {
			return
		}

		const targetWidth = Math.round(rect.width)
		const targetHeight = Math.round(rect.height)
		if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
			canvas.width = targetWidth
			canvas.height = targetHeight
		}

		const ctx = canvas.getContext('2d')
		if (!ctx) {
			return
		}

		ctx.clearRect(0, 0, canvas.width, canvas.height)

		if (!video.videoWidth || !video.videoHeight) {
			return
		}
		const currentFrame = Math.max(0, Math.floor(video.currentTime * Math.max(result.fps, 1) + 1e-6))
		drawAnnotatedOverlay(ctx, result, points, {
			width: canvas.width,
			height: canvas.height,
			sourceWidth: video.videoWidth,
			sourceHeight: video.videoHeight,
			currentTime: video.currentTime,
			currentFrame,
		})
	}, [points, result, resultCanvasRef, resultVideoRef])

	useEffect(() => {
		if (!result || !videoUrl) {
			return
		}

		const video = resultVideoRef.current
		if (!video) {
			return
		}

		let animationFrameId = 0

		const render = () => {
			drawResultOverlay()
			if (!video.paused && !video.ended) {
				animationFrameId = window.requestAnimationFrame(render)
			}
		}

		const handlePlay = () => {
			window.cancelAnimationFrame(animationFrameId)
			animationFrameId = window.requestAnimationFrame(render)
		}

		const handlePauseLike = () => {
			window.cancelAnimationFrame(animationFrameId)
			drawResultOverlay()
		}

		const handleResize = () => {
			drawResultOverlay()
		}

		video.addEventListener('play', handlePlay)
		video.addEventListener('pause', handlePauseLike)
		video.addEventListener('seeked', handlePauseLike)
		video.addEventListener('timeupdate', handlePauseLike)
		window.addEventListener('resize', handleResize)

		drawResultOverlay()

		return () => {
			window.cancelAnimationFrame(animationFrameId)
			video.removeEventListener('play', handlePlay)
			video.removeEventListener('pause', handlePauseLike)
			video.removeEventListener('seeked', handlePauseLike)
			video.removeEventListener('timeupdate', handlePauseLike)
			window.removeEventListener('resize', handleResize)
		}
	}, [resultVideoRef, result, videoUrl, drawResultOverlay])
}
