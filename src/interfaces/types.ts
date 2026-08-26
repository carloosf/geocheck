export interface Point {
	x: number
	y: number
}

export interface TrackedDetection {
	frame_index: number
	timestamp_s: number
	track_id: number | null
	x1: number
	y1: number
	x2: number
	y2: number
	confidence: number
	class_id: number
	class_name: string
}

export type CountSensitivity = 'sensivel' | 'padrao' | 'conservador'

export interface CountSensitivityOption {
	value: CountSensitivity
	label: string
	description: string
}

export interface InferenceResult {
	roi_applied: boolean
	count_sensitivity: CountSensitivity
	count_line_applied: boolean
	count_direction: string | null
	counted_track_ids: number[]
	counted_track_frames: Record<string, number>
	normalized_video_ref?: string | null
	count_raw: number
	count_roi: number
	estimated_weight?: number
	confidence?: number
	fps: number
	frame_count: number
	tracked_detections: TrackedDetection[]
}

export interface SystemNotice {
	type: 'error'
	message: string
}

export interface ExtractedVideoFrame {
	dataUrl: string
	durationS: number | null
	fps: number | null
	frameCount: number | null
	videoRef: string | null
}

export interface OverlayRenderContext {
	width: number
	height: number
	sourceWidth: number
	sourceHeight: number
	currentTime: number
	currentFrame: number
}
