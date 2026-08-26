export function clamp01(value: number): number {
	return Math.max(0, Math.min(1, value))
}

export function getVideoPreviewTimestamp(durationS: number, position: number): number {
	if (!Number.isFinite(durationS) || durationS <= 0) {
		return 0.05
	}

	const safeEnd = Math.max(0, durationS - 0.05)
	return Math.min(safeEnd, Math.max(0, durationS * clamp01(position)))
}

export function parseNullableHeaderNumber(headers: Headers, name: string): number | null {
	const raw = headers.get(name)
	if (!raw) {
		return null
	}

	const parsed = Number(raw)
	return Number.isFinite(parsed) ? parsed : null
}

export function formatVideoTimestamp(seconds: number): string {
	if (!Number.isFinite(seconds) || seconds <= 0) {
		return '0:00'
	}

	const roundedSeconds = Math.floor(seconds)
	const minutes = Math.floor(roundedSeconds / 60)
	const remainder = String(roundedSeconds % 60).padStart(2, '0')
	return `${minutes}:${remainder}`
}

export function formatVideoDuration(seconds: number): string {
	if (!Number.isFinite(seconds) || seconds <= 0) {
		return '0:00'
	}

	return formatVideoTimestamp(Math.ceil(seconds))
}

export function formatPreviewFrameLabel(positionPercent: number, durationS: number | null): string {
	if (!durationS || durationS <= 0) {
		if (positionPercent <= 5) {
			return 'Início'
		}
		if (positionPercent >= 95) {
			return 'Fim'
		}
		return `${Math.round(positionPercent)}% do vídeo`
	}

	const currentTime = getVideoPreviewTimestamp(durationS, positionPercent / 100)
	return `${formatVideoTimestamp(currentTime)} / ${formatVideoDuration(durationS)}`
}
