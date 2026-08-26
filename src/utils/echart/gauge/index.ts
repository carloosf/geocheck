import { GaugeColors } from '$/constants/echarts'
import type { GaugeRange } from '$/interfaces/plotter'

export function normalizeValue(value: number, range: GaugeRange): number {
	const [min, max] = range
	const rangeSize = max - min

	if (rangeSize <= 0) {
		return 0
	}

	return Math.min(1, Math.max(0, (value - min) / rangeSize))
}

export function createGaugeZones(
	range: GaugeRange,
	acceptableRange?: GaugeRange,
): [number, string][] {
	if (!acceptableRange) {
		return [[1, GaugeColors.acceptable]]
	}

	const acceptableMin = normalizeValue(acceptableRange[0], range)

	const acceptableMax = normalizeValue(acceptableRange[1], range)

	return [
		[acceptableMin, GaugeColors.outsideAcceptable],
		[acceptableMax, GaugeColors.acceptable],
		[1, GaugeColors.outsideAcceptable],
	]
}

export function isValueAcceptable(value: number, acceptableRange?: GaugeRange): boolean {
	if (!acceptableRange) {
		return true
	}

	const [min, max] = acceptableRange

	return value >= min && value <= max
}

export function formatGaugeValue(value: number, decimals: number, unit: string): string {
	return `${value.toFixed(decimals)} ${unit}`.trim()
}
