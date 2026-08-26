import type {
	CustomSeriesRenderItem,
	CustomSeriesRenderItemAPI,
	CustomSeriesRenderItemParams,
} from 'echarts'
import { compassCollors, directions } from '$/constants/echarts'

type CompassRenderItemReturn = ReturnType<CustomSeriesRenderItem>

type CompassChildren = Extract<CompassRenderItemReturn, { type: 'group' }>['children']

function renderLabelCardinals({
	centerX,
	centerY,
	labelRadius,
}: {
	centerX: number
	centerY: number
	labelRadius: number
}) {
	const children: CompassChildren = []
	for (const direction of directions) {
		const position = polarToCartesian(centerX, centerY, labelRadius, direction.angle)
		children.push({
			type: 'text',
			name: `label-${direction.shortText}`,
			style: {
				x: position.x,
				y: position.y,
				text: direction.shortText,
				fill: compassCollors.cardinalText,
				font: direction.cardinal ? '500 16px Sen, sans-serif' : '500 15px Sen, sans-serif',
				align: 'center',
				verticalAlign: 'middle',
			},
			silent: true,
		})
	}
	return children
}

function renderRoseCardinals({
	centerX,
	centerY,
	radius,
	roseRadius,
}: {
	centerX: number
	centerY: number
	radius: number
	roseRadius: number
}) {
	const children: CompassChildren = []
	for (const direction of directions) {
		const halfBaseAngle = direction.cardinal ? 7 : 6
		const tip = polarToCartesian(centerX, centerY, roseRadius, direction.angle)
		const baseLeft = polarToCartesian(
			centerX,
			centerY,
			radius * 0.2,
			direction.angle - halfBaseAngle - 5,
		)
		const baseRight = polarToCartesian(
			centerX,
			centerY,
			radius * 0.2,
			direction.angle + halfBaseAngle + 5,
		)
		children.push({
			type: 'polygon',
			name: `rose-${direction.shortText}`,
			shape: {
				points: [
					[baseLeft.x, baseLeft.y],
					[tip.x, tip.y],
					[baseRight.x, baseRight.y],
				],
			},
			style: {
				fill: direction.color,
				shadowBlur: 2,
				shadowColor: 'rgba(0, 0, 0, 0.12)',
			},
			silent: true,
			transition: 'all',
		})
	}
	return children
}

export function renderBorder({
	centerX,
	centerY,
	scale,
}: {
	centerX: number
	centerY: number
	scale: number
}) {
	const children: CompassChildren = []
	children.push({
		type: 'circle',
		name: 'compass-border',
		shape: {
			cx: centerX,
			cy: centerY,
			r: 120 * scale,
		},
		style: {
			fill: 'transparent',
			stroke: compassCollors.border,
			lineWidth: scale,
		},
		silent: true,
		transition: 'all',
	})
	return children
}

export function renderBackground({
	centerX,
	centerY,
	outerRadius,
}: {
	centerX: number
	centerY: number
	outerRadius: number
}) {
	const children: CompassChildren = []
	children.push({
		type: 'circle',
		name: 'compass-background',
		shape: {
			cx: centerX,
			cy: centerY,
			r: outerRadius,
		},
		style: {
			fill: 'transparent',
			stroke: compassCollors.compassBackground,
			lineWidth: outerRadius * 2.5,
		},
		silent: true,
		transition: 'all',
	})
	return children
}

export function renderNeedle({
	centerX,
	centerY,
	normalizedAngle,
	radius,
}: {
	centerX: number
	centerY: number
	radius: number
	normalizedAngle: number
}) {
	const needleStart = polarToCartesian(centerX, centerY, radius * 0.08, -normalizedAngle || 1)
	const needleEnd = polarToCartesian(centerX, centerY, radius * 0.7, -normalizedAngle || -1)
	const children: CompassChildren = []
	children.push({
		type: 'line',
		name: 'needle',
		shape: {
			x1: needleStart.x,
			y1: needleStart.y,
			x2: needleEnd.x,
			y2: needleEnd.y,
		},
		style: {
			stroke: compassCollors.needle,
			lineWidth: 7,
			lineCap: 'butt',
			shadowBlur: 4,
			shadowColor: 'rgba(0, 0, 0, 0.3)',
		},
		silent: true,
		transition: 'all',
	})
	return children
}

export function renderNeedleTip({
	centerX,
	centerY,
	normalizedAngle,
	radius,
}: {
	centerX: number
	centerY: number
	radius: number
	normalizedAngle: number
}) {
	const needleTip = polarToCartesian(centerX, centerY, radius * 0.85, -normalizedAngle)
	const needleLeft = polarToCartesian(centerX, centerY, radius * 0.65, -(normalizedAngle - 6))
	const needleRight = polarToCartesian(centerX, centerY, radius * 0.65, -(normalizedAngle + 6))
	const children: CompassChildren = []
	children.push({
		type: 'polygon',
		name: 'needle-tip',
		shape: {
			points: [
				[needleLeft.x, needleLeft.y],
				[needleTip.x, needleTip.y],
				[needleRight.x, needleRight.y],
			],
		},
		style: {
			fill: compassCollors.needle,
			shadowBlur: 4,
			shadowColor: 'rgba(0, 0, 0, 0.3)',
		},
		silent: true,
		transition: 'all',
	})
	return children
}

export function renderNeedleCenter({
	centerX,
	centerY,
	scale,
}: {
	centerX: number
	centerY: number
	scale: number
}) {
	const children: CompassChildren = []
	children.push({
		type: 'circle',
		name: 'needle-center',
		shape: {
			cx: centerX,
			cy: centerY,
			r: 11 * scale,
		},
		style: {
			fill: compassCollors.center,
			stroke: compassCollors.centerBorder,
			lineWidth: 1,
		},
		silent: true,
	})
	return children
}

export function renderAngleValue({
	centerX,
	centerY,
	normalizedAngle,
	radius,
}: {
	centerX: number
	centerY: number
	radius: number
	normalizedAngle: number
}) {
	const children: CompassChildren = []
	children.push({
		type: 'text',
		name: 'angle-value',
		style: {
			x: centerX,
			y: centerY + radius * 1.35,
			text: `${normalizedAngle.toFixed(2)}°`,
			fill: compassCollors.text,
			font: '600 16px Sen, sans-serif',
			align: 'center',
			verticalAlign: 'middle',
		},
		silent: true,
	})
	return children
}

export function normalizeAngle(angle: number): number {
	if (!Number.isFinite(angle)) {
		return 0
	}
	return ((angle % 360) + 360) % 360
}

/**
 * Retorna o equivalente de `to` que exige o menor deslocamento
 * angular a partir de `from`.
 *
 * Ex.:
 * 359 -> 1  === 361
 * 1   -> 359 === -1
 */
export function shortestAngle(from: number, to: number): number {
	let diff = to - from
	if (diff > 180) {
		diff -= 360
	}
	if (diff < -180) {
		diff += 360
	}
	return from + diff
}

function toRadians(angle: number): number {
	return (angle * Math.PI) / 180
}

function polarToCartesian(centerX: number, centerY: number, radius: number, angle: number) {
	const radians = toRadians(angle - 90)
	return {
		x: centerX + radius * Math.cos(radians),
		y: centerY + radius * Math.sin(radians),
	}
}

export function createCompassRenderItem(): CustomSeriesRenderItem {
	return (_params: CustomSeriesRenderItemParams, api: CustomSeriesRenderItemAPI) => {
		const width = api.getWidth()
		const height = api.getHeight()
		const centerX = width / 2
		const centerY = height * 0.45
		const radius = Math.min(width, height) * 0.3
		const scale = radius / 100
		const outerRadius = radius * 0.5
		const roseRadius = radius * 0.8
		const labelRadius = radius * 0.96
		const animatedAngle = Number(api.value(0)) || 0
		const normalizedAngle = normalizeAngle(animatedAngle)
		const children: CompassChildren = [
			...renderBorder({ centerX, centerY, scale }),
			...renderBackground({ centerX, centerY, outerRadius }),
			...renderRoseCardinals({ centerX, centerY, radius, roseRadius }),
			...renderLabelCardinals({ centerX, centerY, labelRadius }),
			...renderNeedle({ centerX, centerY, radius, normalizedAngle }),
			...renderNeedleTip({ centerX, centerY, radius, normalizedAngle }),
			...renderNeedleCenter({ centerX, centerY, scale }),
			...renderAngleValue({ centerX, centerY, radius, normalizedAngle }),
		]

		return {
			type: 'group',
			children,
			transition: 'all',
		}
	}
}
