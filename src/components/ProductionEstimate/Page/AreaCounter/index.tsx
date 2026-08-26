import { LucideArrowLeft, LucideCheck, LucideRotateCcw } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { ButtonAction } from '$/components/ui/Button/Action'
import { CLOSE_NODE_RADIUS_PX, ROI_FILL, ROI_STROKE, ROI_STROKE_DARK } from '$/constants/video'
import { useReplaceVideoURL } from '$/hooks/useReplaceVideoURL'
import { submitInference } from '$/lib/video/api'
import { getRuntimeArtifactUrl } from '$/lib/video/runtime-artifacts'
import { formatPreviewFrameLabel } from '$/lib/video/video-metadata'
import { useProductionEstimateStore } from '$/stores/productionEstimateStore'
import { CardHeader } from '../CardHeader'
import { tw as twIndex } from '../tw'
import { FrameScrubber } from './FrameScrubber'
import { PreviewContainer } from './PreviewContainer'
import { SensitivityToggle } from './SensitivityToggle'
import { tw } from './tw'

export function AreaCounter() {
	const previewCanvasRef = useRef<HTMLCanvasElement>(null)
	const previewContainerRef = useRef<HTMLDivElement>(null)
	const previewImageRef = useRef<HTMLImageElement | null>(null)
	const {
		countSensitivity,
		currentStep,
		file,
		frameUrl,
		hoverPoint,
		isPolygonClosed,
		points,
		previewFramePosition,
		previewVideoDurationS,
	} = useProductionEstimateStore(
		useShallow((s) => ({
			countSensitivity: s.countSensitivity,
			currentStep: s.currentStep,
			file: s.file,
			frameUrl: s.frameUrl,
			hoverPoint: s.hoverPoint,
			isPolygonClosed: s.isPolygonClosed,
			points: s.points,
			previewFramePosition: s.previewFramePosition,
			previewVideoDurationS: s.previewVideoDurationS,
		})),
	)

	const setState = useProductionEstimateStore((s) => s.setState)
	const setPreviewScrubbing = useProductionEstimateStore((s) => s.setPreviewScrubbing)
	const updateRef = useProductionEstimateStore((s) => s.updateRef)

	const { replaceVideoURL } = useReplaceVideoURL()
	const [isLoading, setIsLoading] = useState(false)

	const previewFrameLabel = useMemo(
		() => formatPreviewFrameLabel(previewFramePosition, previewVideoDurationS),
		[previewFramePosition, previewVideoDurationS],
	)

	const drawPreviewCanvas = useCallback(() => {
		const canvas = previewCanvasRef.current
		const image = previewImageRef.current
		if (!canvas || !image) {
			return
		}

		const ctx = canvas.getContext('2d')
		if (!ctx) {
			return
		}

		ctx.clearRect(0, 0, canvas.width, canvas.height)
		ctx.drawImage(image, 0, 0, canvas.width, canvas.height)

		if (points.length === 0) {
			return
		}

		const displayPoints = points.map((point) => ({
			x: point.x * canvas.width,
			y: point.y * canvas.height,
		}))

		if (displayPoints.length > 0) {
			ctx.strokeStyle = ROI_STROKE
			ctx.lineWidth = 2
			ctx.beginPath()
			ctx.moveTo(displayPoints[0].x, displayPoints[0].y)
			for (let index = 1; index < displayPoints.length; index += 1) {
				ctx.lineTo(displayPoints[index].x, displayPoints[index].y)
			}

			if (isPolygonClosed && points.length >= 3) {
				ctx.lineTo(displayPoints[0].x, displayPoints[0].y)
				ctx.fillStyle = ROI_FILL
				ctx.fill()
			}
			ctx.stroke()
		}

		if (!isPolygonClosed && hoverPoint !== null && displayPoints.length > 0) {
			const lastPoint = displayPoints[displayPoints.length - 1]
			const hoverDisplayPoint = {
				x: hoverPoint.x * canvas.width,
				y: hoverPoint.y * canvas.height,
			}
			const previewTarget =
				displayPoints.length >= 3 &&
				Math.hypot(
					hoverDisplayPoint.x - displayPoints[0].x,
					hoverDisplayPoint.y - displayPoints[0].y,
				) <= CLOSE_NODE_RADIUS_PX
					? displayPoints[0]
					: hoverDisplayPoint

			ctx.save()
			ctx.strokeStyle = 'rgba(22, 163, 74, 0.75)'
			ctx.lineWidth = 2
			ctx.setLineDash([8, 6])
			ctx.beginPath()
			ctx.moveTo(lastPoint.x, lastPoint.y)
			ctx.lineTo(previewTarget.x, previewTarget.y)
			ctx.stroke()
			ctx.restore()
		}

		displayPoints.forEach((point, index) => {
			ctx.beginPath()
			ctx.arc(point.x, point.y, 16, 0, Math.PI * 2)
			const isSnapTarget =
				index === 0 &&
				!isPolygonClosed &&
				hoverPoint !== null &&
				displayPoints.length >= 3 &&
				Math.hypot(hoverPoint.x * canvas.width - point.x, hoverPoint.y * canvas.height - point.y) <=
					CLOSE_NODE_RADIUS_PX
			ctx.fillStyle = isSnapTarget ? ROI_STROKE_DARK : ROI_STROKE
			ctx.fill()

			ctx.beginPath()
			ctx.arc(point.x, point.y, 12, 0, Math.PI * 2)
			ctx.fillStyle = '#ffffff'
			ctx.fill()

			ctx.fillStyle = ROI_STROKE
			ctx.font = '600 12px "Geist", sans-serif'
			ctx.textAlign = 'center'
			ctx.textBaseline = 'middle'
			ctx.fillText((index + 1).toString(), point.x, point.y)
		})
	}, [hoverPoint, isPolygonClosed, points])

	const handleSubmit = useCallback(async () => {
		if (!file || points.length < 3 || !isPolygonClosed) {
			return
		}

		setIsLoading(true)
		setState('notice', null)

		try {
			const inferenceResult = await submitInference(file, points, countSensitivity)
			setState('result', inferenceResult)
			if (inferenceResult.normalized_video_ref) {
				replaceVideoURL(getRuntimeArtifactUrl(inferenceResult.normalized_video_ref))
			}
			setState('currentStep', 3)
		} catch (submissionError) {
			setState('notice', {
				type: 'error',
				message:
					submissionError instanceof Error
						? submissionError.message
						: 'Ocorreu um erro ao enviar para contagem. Tente novamente.',
			})
		} finally {
			setIsLoading(false)
		}
	}, [countSensitivity, file, isPolygonClosed, points, replaceVideoURL, setState])

	const handleBackToUpload = () => {
		updateRef('previewVideoRef', null)
		setState('currentStep', 1)
		setState('result', null)
		setState('notice', null)
		setState('points', [])
		setState('isPolygonClosed', false)
		setState('hoverPoint', null)
		setState('draggedPointId', null)
		setState('isPreviewFrameLoading', false)
		setState('previewThumbnailUrl', null)
		setPreviewScrubbing(false)
	}

	const handleResetPoints = () => {
		setState('points', [])
		setState('isPolygonClosed', false)
		setState('hoverPoint', null)
		setState('draggedPointId', null)
	}

	useEffect(() => {
		if (!frameUrl || currentStep < 2) {
			return
		}

		let wasCanceled = false
		const image = new Image()
		image.crossOrigin = 'anonymous'
		image.onload = () => {
			if (wasCanceled) {
				return
			}
			previewImageRef.current = image
			const canvas = previewCanvasRef.current
			const container = previewContainerRef.current
			if (!canvas || !container) {
				return
			}

			const containerWidth = container.clientWidth
			const aspectRatio = image.height / image.width
			const displayHeight = containerWidth * aspectRatio

			canvas.width = containerWidth
			canvas.height = displayHeight

			drawPreviewCanvas()
		}
		image.src = frameUrl

		return () => {
			wasCanceled = true
		}
	}, [drawPreviewCanvas, frameUrl, currentStep])

	return (
		<div className={tw.container}>
			<CardHeader
				title='Etapa 2: Definir área de contagem'
				subtitle={
					isPolygonClosed
						? 'Ajuste a área arrastando os pontos antes de avançar.'
						: 'Clique para adicionar nós e feche a área clicando novamente no primeiro ponto.'
				}
			/>
			<div className='size-full flex flex-col gap-4'>
				<PreviewContainer
					isLoading={isLoading}
					previewCanvasRef={previewCanvasRef}
					previewContainerRef={previewContainerRef}
				/>

				<FrameScrubber
					isLoading={isLoading}
					previewFrameLabel={previewFrameLabel}
					onPointerDown={() => setPreviewScrubbing(true)}
				/>

				{isPolygonClosed && <SensitivityToggle disabled={isLoading} />}

				<div className='mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
					<ButtonAction
						title='Selecionar outro vídeo'
						onClick={handleBackToUpload}
						disabled={isLoading}
					>
						<LucideArrowLeft className='h-4 w-4' />
					</ButtonAction>
					{isPolygonClosed && !isLoading ? (
						<div className={twIndex.statusPill}>
							<LucideCheck className='h-3.5 w-3.5' strokeWidth={3} />
							<span>
								Área definida · {points.length} {points.length === 1 ? 'nó' : 'nós'}
							</span>
						</div>
					) : (
						<div />
					)}
					<div className='flex items-center gap-2'>
						<ButtonAction title='Limpar área' onClick={handleResetPoints} disabled={isLoading}>
							<LucideRotateCcw className='h-4 w-4' />
						</ButtonAction>
						<ButtonAction
							onClick={handleSubmit}
							title={isLoading ? 'Processando...' : 'Avançar'}
							disabled={points.length < 3 || !isPolygonClosed || isLoading}
						/>
					</div>
				</div>
			</div>
		</div>
	)
}
