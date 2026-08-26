import { type RefObject, useCallback, useEffect } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { GrapeLoader } from '$/components/ui/GrapeLoading'
import { CLOSE_NODE_RADIUS_PX } from '$/constants/video'
import {
	distanceSquaredInCanvasPixels,
	findNodeIndexAtPoint,
	getCanvasPoint,
} from '$/lib/video/geometry'
import { useProductionEstimateStore } from '$/stores/productionEstimateStore'
import { Polygon } from './Polygon'
import { tw } from './tw'

export function PreviewContainer({
	isLoading,
	previewCanvasRef,
	previewContainerRef,
}: Readonly<{
	isLoading: boolean
	previewCanvasRef: RefObject<HTMLCanvasElement | null>
	previewContainerRef: RefObject<HTMLDivElement | null>
}>) {
	const { draggedPointId, isPolygonClosed, isPreviewFrameLoading, points } =
		useProductionEstimateStore(
			useShallow((s) => ({
				draggedPointId: s.draggedPointId,
				isPolygonClosed: s.isPolygonClosed,
				isPreviewFrameLoading: s.isPreviewFrameLoading,
				points: s.points,
			})),
		)
	const polygonCursor = isPolygonClosed ? 'cursor-crosshair' : 'cursor-grab'

	const setState = useProductionEstimateStore((s) => s.setState)

	const handleCanvasMouseDown = useCallback(
		(event: React.MouseEvent<HTMLCanvasElement>) => {
			if (!isPolygonClosed) {
				return
			}

			const canvas = previewCanvasRef.current
			if (!canvas || points.length === 0) {
				return
			}

			const rect = canvas.getBoundingClientRect()
			const clickPoint = getCanvasPoint(event, rect)
			const roiNodeIndex = findNodeIndexAtPoint(clickPoint, points, rect.width, rect.height)
			if (roiNodeIndex === -1) {
				return
			}

			event.preventDefault()
			setState('draggedPointId', roiNodeIndex)
			setState('notice', null)
		},
		[isPolygonClosed, points, previewCanvasRef, setState],
	)

	const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
		if (isPolygonClosed) {
			return
		}

		const canvas = previewCanvasRef.current
		if (!canvas) {
			return
		}

		const rect = canvas.getBoundingClientRect()
		const { x, y } = getCanvasPoint(event, rect)

		if (!isPolygonClosed) {
			if (points.length >= 3) {
				const firstPoint = points[0]
				const firstPointX = firstPoint.x * rect.width
				const firstPointY = firstPoint.y * rect.height
				const distanceX = event.clientX - rect.left - firstPointX
				const distanceY = event.clientY - rect.top - firstPointY
				const distanceSquared = distanceX * distanceX + distanceY * distanceY

				if (distanceSquared <= CLOSE_NODE_RADIUS_PX * CLOSE_NODE_RADIUS_PX) {
					setState('isPolygonClosed', true)
					setState('hoverPoint', null)
					return
				}
			}

			setState('points', [...points, { x, y }])
		}
	}

	const handleCanvasContextMenu = (event: React.MouseEvent<HTMLCanvasElement>) => {
		const canvas = previewCanvasRef.current
		if (!canvas) {
			return
		}

		const rect = canvas.getBoundingClientRect()
		const clickPoint = getCanvasPoint(event, rect)
		if (!isPolygonClosed || points.length === 0) {
			return
		}
		const lastPoint = points[points.length - 1]
		const distanceSquared = distanceSquaredInCanvasPixels(
			clickPoint,
			lastPoint,
			rect.width,
			rect.height,
		)

		if (distanceSquared > CLOSE_NODE_RADIUS_PX ** 2) {
			return
		}

		event.preventDefault()
		if (!isPolygonClosed) {
			setState('points', points.slice(0, -1))
			setState('isPolygonClosed', false)
		}
	}

	const handleCanvasMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
		const canvas = previewCanvasRef.current
		if (!canvas) {
			return
		}

		const rect = canvas.getBoundingClientRect()
		const nextPoint = getCanvasPoint(event, rect)

		if (draggedPointId !== null && isPolygonClosed) {
			setState(
				'points',
				points.map((point, index) => (index === draggedPointId ? nextPoint : point)),
			)
			return
		}

		if (isPolygonClosed) {
			return
		}

		setState('hoverPoint', nextPoint)
	}

	const handleCanvasMouseLeave = () => {
		if (draggedPointId === null) {
			setState('hoverPoint', null)
		}
	}

	useEffect(() => {
		if (draggedPointId === null) {
			return
		}

		const releaseDrag = () => {
			setState('draggedPointId', null)
		}

		window.addEventListener('mouseup', releaseDrag)
		return () => {
			window.removeEventListener('mouseup', releaseDrag)
		}
	}, [draggedPointId, setState])

	return (
		<div ref={previewContainerRef} className={tw.previewContainer}>
			<canvas
				ref={previewCanvasRef}
				onMouseDown={handleCanvasMouseDown}
				onClick={handleCanvasClick}
				onContextMenu={handleCanvasContextMenu}
				onMouseMove={handleCanvasMouseMove}
				onMouseLeave={handleCanvasMouseLeave}
				className={`w-full ${draggedPointId !== null ? 'cursor-grabbing' : polygonCursor}`}
			/>
			{isLoading && (
				<div className={tw.polygonContainer}>
					<Polygon />
					<div className={tw.polygonSubmitInfoContainer}>
						<div className={tw.polygonSubmitInfoDialog}>
							<p className={tw.polygonSubmitInfoTitle}>Analisando área de contagem</p>
							<p className={tw.polygonSubmitInfoSubtitle}>
								Detectando tracks únicos dentro da área definida.
							</p>
						</div>
					</div>
				</div>
			)}
			{isPreviewFrameLoading && !isLoading && (
				<div className={tw.loadingContainer}>
					<div className={tw.loading}>
						<GrapeLoader />
						<p className={tw.loadingText}>Carregando cena...</p>
					</div>
				</div>
			)}
		</div>
	)
}
