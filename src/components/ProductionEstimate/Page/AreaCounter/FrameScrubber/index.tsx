import { LucideChevronLeft, LucideChevronRight, LucideFilm } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useRef } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useDebounce } from '$/hooks/useDebounce'
import { extractVideoFrameFromServer } from '$/lib/video/video-frame'
import { clamp01 } from '$/lib/video/video-metadata'
import { useProductionEstimateStore } from '$/stores/productionEstimateStore'
import { Slider } from '../ui/Slider'
import { tw } from './tw'

export function FrameScrubber({
	isLoading,
	previewFrameLabel,
	onPointerDown,
}: Readonly<{
	isLoading: boolean
	previewFrameLabel: string
	onPointerDown: () => void
}>) {
	const isPreviewThumbnailInFlightRef = useRef(false)
	const {
		file,
		frameUrl,
		isPreviewFrameLoading,
		isPreviewScrubbing,
		previewFramePosition,
		previewThumbnailUrl,
	} = useProductionEstimateStore(
		useShallow((s) => ({
			file: s.file,
			frameUrl: s.frameUrl,
			isPreviewFrameLoading: s.isPreviewFrameLoading,
			isPreviewScrubbing: s.isPreviewScrubbing,
			previewFramePosition: s.previewFramePosition,
			previewThumbnailUrl: s.previewThumbnailUrl,
		})),
	)

	const isPreviewScrubbingRef = useProductionEstimateStore((s) => s.isPreviewScrubbingRef)
	const previewThumbnailRequestIdRef = useProductionEstimateStore(
		(s) => s.previewThumbnailRequestIdRef,
	)
	const previewVideoRef = useProductionEstimateStore((s) => s.previewVideoRef)
	const queuedPreviewThumbnailPositionRef = useProductionEstimateStore(
		(s) => s.queuedPreviewThumbnailPositionRef,
	)

	const setState = useProductionEstimateStore((s) => s.setState)
	const setPreviewScrubbing = useProductionEstimateStore((s) => s.setPreviewScrubbing)
	const updateRef = useProductionEstimateStore((s) => s.updateRef)

	const extractAuthoritativePreviewFrame = useCallback(
		async (nextPosition: number) => {
			const cachedVideoRef = previewVideoRef.current
			if (cachedVideoRef) {
				try {
					return await extractVideoFrameFromServer(null, nextPosition, cachedVideoRef)
				} catch {
					previewVideoRef.current = null
				}
			}

			if (!file) {
				throw new Error('Arquivo de vídeo não selecionado.')
			}

			return extractVideoFrameFromServer(file, nextPosition)
		},
		[file, previewVideoRef],
	)

	const updatePreviewThumbnail = useCallback(
		async (nextPositionPercent: number) => {
			if (!file) {
				return
			}

			const nextPosition = clamp01(nextPositionPercent / 100)
			const requestId = previewThumbnailRequestIdRef.current + 1
			previewThumbnailRequestIdRef.current = requestId

			try {
				const extractedFrame = await extractAuthoritativePreviewFrame(nextPosition)
				if (previewThumbnailRequestIdRef.current !== requestId) {
					return
				}
				if (extractedFrame.videoRef) {
					previewVideoRef.current = extractedFrame.videoRef
				}
				setState('previewThumbnailUrl', extractedFrame.dataUrl)
				if (extractedFrame.durationS !== null) {
					setState('previewVideoDurationS', extractedFrame.durationS)
				}
			} catch {
				// Mantem a ultima cena valida enquanto uma extracao intermediaria falha.
				return
			}
		},
		[
			previewThumbnailRequestIdRef,
			previewVideoRef,
			file,
			setState,
			extractAuthoritativePreviewFrame,
		],
	)

	const queuePreviewThumbnail = useCallback(
		(nextPositionPercent: number) => {
			queuedPreviewThumbnailPositionRef.current = nextPositionPercent
			if (isPreviewThumbnailInFlightRef.current) {
				return
			}

			isPreviewThumbnailInFlightRef.current = true
			void (async () => {
				try {
					while (
						isPreviewScrubbingRef.current &&
						queuedPreviewThumbnailPositionRef.current !== null
					) {
						const queuedPosition = queuedPreviewThumbnailPositionRef.current
						queuedPreviewThumbnailPositionRef.current = null
						await updatePreviewThumbnail(queuedPosition)
					}
				} finally {
					isPreviewThumbnailInFlightRef.current = false
				}
			})()
		},
		[isPreviewScrubbingRef, queuedPreviewThumbnailPositionRef, updatePreviewThumbnail],
	)

	const debouncedQueuePreviewThumbnail = useDebounce(queuePreviewThumbnail, 300)

	const handlePreviewFramePositionChange = useCallback(
		(value: number[]) => {
			const nextValue = value[0] ?? 0
			setPreviewScrubbing(true)
			setState('previewFramePosition', nextValue)
			debouncedQueuePreviewThumbnail(nextValue)
		},
		[setState, setPreviewScrubbing, debouncedQueuePreviewThumbnail],
	)

	const updatePreviewFrame = useCallback(
		async (nextPositionPercent: number) => {
			if (!file) {
				return
			}

			const nextPosition = clamp01(nextPositionPercent / 100)
			setState('isPreviewFrameLoading', true)
			setState('notice', null)

			try {
				const extractedFrame = await extractAuthoritativePreviewFrame(nextPosition)
				if (extractedFrame.videoRef) {
					updateRef('previewVideoRef', extractedFrame.videoRef)
				}
				setState('frameUrl', extractedFrame.dataUrl)
				setState('previewThumbnailUrl', extractedFrame.dataUrl)
				setState('previewFramePosition', Math.round(nextPosition * 100))
				if (extractedFrame.durationS !== null) {
					setState('previewVideoDurationS', extractedFrame.durationS)
				}
			} catch (frameError) {
				setState('notice', {
					type: 'error',
					message:
						frameError instanceof Error ? frameError.message : 'Erro ao trocar a cena do vídeo.',
				})
			} finally {
				setState('isPreviewFrameLoading', false)
			}
		},
		[file, updateRef, setState, extractAuthoritativePreviewFrame],
	)

	const handlePreviewFramePositionCommit = (value: number[]) => {
		const nextValue = value[0] ?? 0
		setState('previewFramePosition', nextValue)
		setPreviewScrubbing(false)
		updatePreviewFrame(nextValue)
	}

	const handlePreviewFrameStep = (direction: -1 | 1) => {
		const nextValue = Math.max(0, Math.min(100, previewFramePosition + direction * 10))
		setState('previewFramePosition', nextValue)
		updatePreviewFrame(nextValue)
	}
	return (
		<div id='container' className={tw.container}>
			<div id='displayContainer' className={tw.displayContainer}>
				<div id='display' className={tw.display}>
					<LucideFilm className='h-4 w-4 text-primary' />
					<span>Cena do vídeo</span>
				</div>
				<span id='timeDisplay' className={tw.timeDisplay}>
					{previewFrameLabel}
				</span>
			</div>
			<div className='flex items-center gap-3'>
				<button
					type='button'
					className={tw.button}
					onClick={() => handlePreviewFrameStep(-1)}
					disabled={isLoading || isPreviewFrameLoading || previewFramePosition <= 0}
					aria-label='Cena anterior'
				>
					<LucideChevronLeft className={tw.buttonIcon} />
				</button>
				<div className='relative w-full py-6' onPointerDown={onPointerDown}>
					{isPreviewScrubbing && (previewThumbnailUrl || frameUrl) && (
						<div
							id='frameContainer'
							className={tw.frameContainer}
							style={{
								left: `clamp(104px, ${previewFramePosition}%, calc(100% - 104px))`,
							}}
						>
							<Image
								src={previewThumbnailUrl ?? frameUrl ?? ''}
								alt=''
								width={200}
								height={110}
								className='aspect-video w-full object-cover'
							/>
							<div className='px-2.5 py-1.5 text-center text-xs font-semibold text-foreground'>
								{previewFrameLabel}
							</div>
							<span className='absolute left-1/2 -bottom-1.25 h-3 w-3 -translate-x-1/2 rotate-45 border-r border-b border-white/80 bg-white' />
						</div>
					)}
					<Slider
						value={[previewFramePosition]}
						min={0}
						max={100}
						step={1}
						onValueChange={handlePreviewFramePositionChange}
						onValueCommit={handlePreviewFramePositionCommit}
						disabled={isLoading || isPreviewFrameLoading}
						aria-label='Cena do vídeo'
					/>
				</div>
				<button
					type='button'
					className={tw.button}
					onClick={() => handlePreviewFrameStep(1)}
					disabled={isLoading || isPreviewFrameLoading || previewFramePosition >= 100}
					aria-label='Próxima cena'
				>
					<LucideChevronRight className={tw.buttonIcon} />
				</button>
			</div>
			<div className={tw.labels}>
				<span>Início</span>
				<span>Meio</span>
				<span>Fim</span>
			</div>
		</div>
	)
}
