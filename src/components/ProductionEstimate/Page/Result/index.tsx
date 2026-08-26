import {
	LucideArrowLeft,
	LucideDownload,
	LucideGrape,
	LucideRefreshCw,
	LucideSave,
	LucideScale,
	LucideTrendingUp,
} from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { ButtonAction } from '$/components/ui/Button/Action'
import { getCountSensitivityLabel } from '$/constants/video'
import { useReplaceVideoURL } from '$/hooks/useReplaceVideoURL'
import { useVideo } from '$/hooks/useVideo'
import { downloadEndpoint } from '$/lib/video/api'
import { buildAnnotatedVideoFilename, extractFilenameFromDisposition } from '$/lib/video/download'
import { useProductionEstimateStore } from '$/stores/productionEstimateStore'
import { CardHeader } from '../CardHeader'
import { tw as twIndex } from '../tw'
import { InfoBox } from './InfoBox'
import { tw } from './tw'

export function Result() {
	const resultVideoRef = useRef<HTMLVideoElement>(null)
	const resultCanvasRef = useRef<HTMLCanvasElement>(null)
	useVideo({ resultCanvasRef, resultVideoRef })
	const { replaceVideoURL } = useReplaceVideoURL()
	const [isDownloadingVideo, setIsDownloadingVideo] = useState(false)
	const { countSensitivity, file, isPolygonClosed, points, result, videoUrl } =
		useProductionEstimateStore(
			useShallow((s) => ({
				countSensitivity: s.countSensitivity,
				file: s.file,
				isPolygonClosed: s.isPolygonClosed,
				points: s.points,
				result: s.result,
				videoUrl: s.videoUrl,
			})),
		)

	const setState = useProductionEstimateStore((s) => s.setState)
	const setPreviewScrubbing = useProductionEstimateStore((s) => s.setPreviewScrubbing)
	const updateRef = useProductionEstimateStore((s) => s.updateRef)

	const handleDownload = useCallback(async () => {
		if (!file || points.length < 3 || !isPolygonClosed || isDownloadingVideo) {
			return
		}

		try {
			setIsDownloadingVideo(true)
			const formData = new FormData()
			formData.append('file', file)
			formData.append('roi', JSON.stringify(points.map((point) => [point.x, point.y])))
			formData.append('count_sensitivity', countSensitivity)

			const response = await fetch(downloadEndpoint, {
				method: 'POST',
				body: formData,
			})

			if (!response.ok) {
				const payload = await response.json().catch(() => null)
				const message =
					payload && typeof payload === 'object' && 'error' in payload
						? String(payload.error)
						: 'Não foi possível baixar o vídeo anotado.'
				throw new Error(message)
			}

			const blob = await response.blob()
			const filename =
				extractFilenameFromDisposition(response.headers.get('content-disposition')) ??
				buildAnnotatedVideoFilename(blob.type.includes('mp4') ? 'mp4' : 'bin')
			const url = URL.createObjectURL(blob)
			const link = document.createElement('a')
			link.href = url
			link.download = filename
			link.click()
			URL.revokeObjectURL(url)
		} catch (downloadError) {
			setState('notice', {
				type: 'error',
				message:
					downloadError instanceof Error
						? downloadError.message
						: 'Não foi possível baixar o vídeo anotado.',
			})
		} finally {
			setIsDownloadingVideo(false)
		}
	}, [countSensitivity, file, isDownloadingVideo, isPolygonClosed, points, setState])

	const handleBackToCountDefinition = () => {
		setState('currentStep', 2)
		setState('result', null)
		setState('notice', null)
		setState('hoverPoint', null)
		setState('draggedPointId', null)
	}

	const handleReset = () => {
		updateRef('previewVideoRef', null)
		setState('currentStep', 1)
		setState('file', null)
		setState('frameUrl', null)
		setState('previewFramePosition', 0)
		setState('previewVideoDurationS', null)
		setState('previewThumbnailUrl', null)
		setPreviewScrubbing(false)
		replaceVideoURL(null)
		setState('points', [])
		setState('isPolygonClosed', false)
		setState('hoverPoint', null)
		setState('draggedPointId', null)
		setState('result', null)
		setState('isPreviewFrameLoading', false)
		setState('notice', null)
	}

	if (!result || !videoUrl) {
		return
	}

	return (
		<div className={tw.container}>
			<CardHeader
				title='Etapa 3: Resultado da contagem'
				subtitle={
					result.roi_applied
						? 'O vídeo abaixo mostra os tracks únicos considerados dentro da área de contagem definida.'
						: ''
				}
			/>
			<span className={`${tw.statusPill} ${twIndex.statusPill}`}>
				Método: {getCountSensitivityLabel(result.count_sensitivity)}
			</span>
			<div id='cardContent' className={tw.cardContent}>
				<div id='infoGrid' className={tw.infoGrid}>
					<InfoBox title='Contagem Final' value={result.count_roi ? result.count_roi : '-'}>
						<LucideGrape className={tw.infoIcon} />
					</InfoBox>
					<InfoBox title='Peso Estimado' value={`${result.estimated_weight || '-'}kg`}>
						<LucideScale className={tw.infoIcon} />
					</InfoBox>
					<InfoBox
						title='Confiança Final'
						value={result.confidence ? `${(result.confidence * 100).toFixed(0)}%` : '-'}
					>
						<LucideTrendingUp className={tw.infoIcon} />
					</InfoBox>
				</div>

				<div id='videoContainer' className={tw.videoContainer}>
					<video
						ref={resultVideoRef}
						src={videoUrl}
						controls
						controlsList='nofullscreen nodownload noremoteplayback'
						playsInline
						autoPlay
						disablePictureInPicture
						loop
						muted
						className='block w-full'
					/>
					<canvas ref={resultCanvasRef} className={tw.canvas} />
				</div>

				<div id='actionContainer' className={tw.actionContainer}>
					<div className='flex gap-2'>
						<ButtonAction onClick={handleBackToCountDefinition}>
							<LucideArrowLeft className='size-4' />
							Voltar
						</ButtonAction>
						<ButtonAction onClick={handleReset}>
							<LucideRefreshCw className='size-4' />
							Refazer
						</ButtonAction>
					</div>
					<div className='flex gap-2'>
						<ButtonAction onClick={handleDownload} disabled={isDownloadingVideo}>
							<LucideDownload className='size-4' />
							{isDownloadingVideo ? 'Baixando...' : 'Baixar'}
						</ButtonAction>
						<ButtonAction onClick={() => {}}>
							<LucideSave className='size-4' />
							Salvar contagem
						</ButtonAction>
					</div>
				</div>
			</div>
		</div>
	)
}
