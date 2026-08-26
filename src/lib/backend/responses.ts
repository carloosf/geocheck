interface TrackedDetectionPayload {
	frame_index?: unknown
	timestamp_s?: unknown
	track_id?: unknown
	x1?: unknown
	y1?: unknown
	x2?: unknown
	y2?: unknown
	confidence?: unknown
	class_id?: unknown
	class_name?: unknown
}

export function normalizeTrackedDetections(payload: unknown): TrackedDetectionPayload[] {
	if (!Array.isArray(payload)) {
		return []
	}

	return payload
		.filter((item) => item && typeof item === 'object')
		.map((item) => {
			const row = item as TrackedDetectionPayload

			let class_name = ''

			if (typeof row.class_name === 'string') {
				class_name = row.class_name
			}

			return {
				frame_index: Number(row.frame_index ?? 0),
				timestamp_s: Number(row.timestamp_s ?? 0),
				track_id: row.track_id === null || row.track_id === undefined ? null : Number(row.track_id),
				x1: Number(row.x1 ?? 0),
				y1: Number(row.y1 ?? 0),
				x2: Number(row.x2 ?? 0),
				y2: Number(row.y2 ?? 0),
				confidence: Number(row.confidence ?? 0),
				class_id: Number(row.class_id ?? -1),
				class_name,
			}
		})
}

export function normalizeCountedTrackFrames(payload: unknown): Record<string, number> {
	if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
		return {}
	}

	return Object.fromEntries(
		Object.entries(payload as Record<string, unknown>)
			.map(([trackId, frameIndex]) => [trackId, Number(frameIndex)] as const)
			.filter(([, frameIndex]) => Number.isFinite(frameIndex)),
	)
}

export function normalizeCountResponse(payload: unknown) {
	const countResult =
		payload && typeof payload === 'object' ? (payload as Record<string, unknown>) : {}

	return {
		roi_applied: Boolean(countResult.roi_applied),
		count_sensitivity:
			typeof countResult.count_sensitivity === 'string' ? countResult.count_sensitivity : 'padrao',
		count_line_applied: Boolean(countResult.count_line_applied),
		count_direction:
			typeof countResult.count_direction === 'string' ? countResult.count_direction : null,
		counted_track_ids: Array.isArray(countResult.counted_track_ids)
			? countResult.counted_track_ids
					.map((value) => Number(value))
					.filter((value) => Number.isFinite(value))
			: [],
		counted_track_frames: normalizeCountedTrackFrames(countResult.counted_track_frames),
		normalized_video_ref:
			typeof countResult.normalized_video_ref === 'string'
				? countResult.normalized_video_ref
				: null,
		count_raw: Number(countResult.count_value_raw ?? 0),
		count_roi: Number(countResult.count_value ?? 0),
		estimated_weight: undefined,
		confidence: undefined,
		fps: Number(countResult.fps ?? 0),
		frame_count: Number(countResult.frame_count ?? 0),
		tracked_detections: normalizeTrackedDetections(countResult.tracked_detections),
	}
}
