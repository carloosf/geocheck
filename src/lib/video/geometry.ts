import { CLOSE_NODE_RADIUS_PX } from '$/constants/video'
import type { Point } from '$/interfaces/types'
import { clamp01 } from './video-metadata'

export function isPointOnSegment(point: Point, start: Point, end: Point): boolean {
	const cross = (point.y - start.y) * (end.x - start.x) - (point.x - start.x) * (end.y - start.y)
	if (Math.abs(cross) > 1e-6) {
		return false
	}

	const dot = (point.x - start.x) * (end.x - start.x) + (point.y - start.y) * (end.y - start.y)
	if (dot < 0) {
		return false
	}

	const lengthSquared =
		(end.x - start.x) * (end.x - start.x) + (end.y - start.y) * (end.y - start.y)
	return dot <= lengthSquared
}

export function isPointInsidePolygon(point: Point, polygon: Point[]): boolean {
	if (polygon.length < 3) {
		return false
	}

	let inside = false
	for (let index = 0; index < polygon.length; index += 1) {
		const current = polygon[index]
		const next = polygon[(index + 1) % polygon.length]

		if (isPointOnSegment(point, current, next)) {
			return true
		}

		const intersects =
			current.y > point.y !== next.y > point.y &&
			point.x <
				((next.x - current.x) * (point.y - current.y)) / (next.y - current.y || Number.EPSILON) +
					current.x

		if (intersects) {
			inside = !inside
		}
	}

	return inside
}

export function distanceSquaredInCanvasPixels(
	point: Point,
	target: Point,
	width: number,
	height: number,
): number {
	const dx = point.x * width - target.x * width
	const dy = point.y * height - target.y * height
	return dx * dx + dy * dy
}

export function getCanvasPoint(event: { clientX: number; clientY: number }, rect: DOMRect): Point {
	return {
		x: clamp01((event.clientX - rect.left) / rect.width),
		y: clamp01((event.clientY - rect.top) / rect.height),
	}
}

export function findNodeIndexAtPoint(
	point: Point,
	polygonPoints: Point[],
	width: number,
	height: number,
): number {
	return polygonPoints.findIndex(
		(target) =>
			distanceSquaredInCanvasPixels(point, target, width, height) <=
			CLOSE_NODE_RADIUS_PX * CLOSE_NODE_RADIUS_PX,
	)
}
