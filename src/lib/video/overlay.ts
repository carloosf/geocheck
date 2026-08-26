import {
	COUNTED_BOX_LABEL_BG,
	COUNTED_BOX_STROKE,
	ROI_FILL_SOFT,
	ROI_LABEL_BG,
	ROI_LABEL_TEXT,
	ROI_STROKE,
} from '$/constants/video'
import type {
	InferenceResult,
	OverlayRenderContext,
	Point,
	TrackedDetection,
} from '$/interfaces/types'
import { isPointInsidePolygon } from './geometry'

export function getCurrentDetections(
	result: InferenceResult,
	currentTime: number,
	currentFrame: number,
): TrackedDetection[] {
	const frameWindow = result.fps > 0 ? 0.5 / result.fps : 0.05

	let currentDetections = result.tracked_detections.filter(
		(detection) => Math.abs(detection.timestamp_s - currentTime) <= frameWindow,
	)

	if (currentDetections.length === 0) {
		currentDetections = result.tracked_detections.filter(
			(detection) => detection.frame_index === currentFrame,
		)
	}

	if (currentDetections.length === 0) {
		const previousFrameIndexes = result.tracked_detections
			.map((detection) => detection.frame_index)
			.filter((frameIndex) => frameIndex <= currentFrame)

		if (previousFrameIndexes.length > 0) {
			const fallbackFrame = Math.max(...previousFrameIndexes)
			currentDetections = result.tracked_detections.filter(
				(detection) => detection.frame_index === fallbackFrame,
			)
		}
	}

	if (currentDetections.length === 0 && result.tracked_detections.length > 0) {
		const fallbackFrame = Math.max(
			...result.tracked_detections.map((detection) => detection.frame_index),
		)
		currentDetections = result.tracked_detections.filter(
			(detection) => detection.frame_index === fallbackFrame,
		)
	}

	return currentDetections
}

export function getDetectionBottomCenter(detection: TrackedDetection): Point {
	return {
		x: (detection.x1 + detection.x2) / 2,
		y: detection.y2,
	}
}

export function buildCountedTrackAcceptedFrameMap(
	result: InferenceResult,
	roiPolygonSource: Point[],
): Map<number, number> {
	const countedTrackIds = new Set(result.counted_track_ids ?? [])
	if (countedTrackIds.size === 0) {
		return new Map()
	}

	const acceptedFrameByTrack = new Map<number, number>()
	for (const trackId of countedTrackIds) {
		const frameFromBackend = result.counted_track_frames?.[String(trackId)]
		if (Number.isFinite(frameFromBackend)) {
			acceptedFrameByTrack.set(trackId, Number(frameFromBackend))
		}
	}

	if (acceptedFrameByTrack.size === countedTrackIds.size) {
		return acceptedFrameByTrack
	}

	for (const detection of result.tracked_detections) {
		if (
			detection.track_id === null ||
			!countedTrackIds.has(detection.track_id) ||
			acceptedFrameByTrack.has(detection.track_id)
		) {
			continue
		}
		const anchor = getDetectionBottomCenter(detection)
		if (roiPolygonSource.length >= 3 && !isPointInsidePolygon(anchor, roiPolygonSource)) {
			continue
		}
		acceptedFrameByTrack.set(detection.track_id, detection.frame_index)
	}

	return acceptedFrameByTrack
}

export function drawAnnotatedOverlay(
	ctx: CanvasRenderingContext2D,
	result: InferenceResult,
	points: Point[],
	{ width, height, sourceWidth, sourceHeight, currentTime, currentFrame }: OverlayRenderContext,
) {
	const scaleX = width / Math.max(1, sourceWidth)
	const scaleY = height / Math.max(1, sourceHeight)
	const roiPolygon = points.map((point) => ({
		x: point.x * width,
		y: point.y * height,
	}))
	const roiPolygonSource = points.map((point) => ({
		x: point.x * sourceWidth,
		y: point.y * sourceHeight,
	}))

	if (roiPolygon.length >= 3) {
		ctx.strokeStyle = ROI_STROKE
		ctx.lineWidth = 2
		ctx.beginPath()
		ctx.moveTo(roiPolygon[0].x, roiPolygon[0].y)
		for (let index = 1; index < roiPolygon.length; index += 1) {
			ctx.lineTo(roiPolygon[index].x, roiPolygon[index].y)
		}
		ctx.closePath()
		ctx.fillStyle = ROI_FILL_SOFT
		ctx.fill()
		ctx.stroke()
	}

	const currentDetections = getCurrentDetections(result, currentTime, currentFrame)
	const acceptedFrameByTrack = buildCountedTrackAcceptedFrameMap(result, roiPolygonSource)
	const filteredDetections = currentDetections.filter((detection) => {
		if (result.roi_applied && roiPolygon.length >= 3) {
			const anchor = getDetectionBottomCenter(detection)
			return isPointInsidePolygon(anchor, roiPolygonSource)
		}

		return true
	})

	ctx.font = '500 12px "Geist", sans-serif'
	ctx.textBaseline = 'top'

	filteredDetections.forEach((detection) => {
		const x = detection.x1 * scaleX
		const y = detection.y1 * scaleY
		const boxWidth = (detection.x2 - detection.x1) * scaleX
		const boxHeight = (detection.y2 - detection.y1) * scaleY
		const hasBeenCounted =
			detection.track_id !== null &&
			(acceptedFrameByTrack.get(detection.track_id) ?? Number.POSITIVE_INFINITY) <= currentFrame
		const annotationStroke = hasBeenCounted ? COUNTED_BOX_STROKE : ROI_STROKE
		const annotationLabelBg = hasBeenCounted ? COUNTED_BOX_LABEL_BG : ROI_LABEL_BG

		ctx.strokeStyle = annotationStroke
		ctx.lineWidth = 2
		ctx.strokeRect(x, y, boxWidth, boxHeight)

		const labelTrackId = hasBeenCounted
			? `contado ${detection.track_id}`
			: `ID ${detection.track_id}`
		const label = detection.track_id !== null ? labelTrackId : detection.class_name
		const textWidth = ctx.measureText(label).width
		const labelHeight = 18

		ctx.fillStyle = annotationLabelBg
		ctx.fillRect(x, Math.max(0, y - labelHeight), textWidth + 12, labelHeight)

		ctx.fillStyle = ROI_LABEL_TEXT
		ctx.fillText(label, x + 6, Math.max(2, y - labelHeight + 3))
	})
}
