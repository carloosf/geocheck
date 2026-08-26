import { LucideUpload } from 'lucide-react'
import { useCallback, useRef } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { ButtonAction } from '$/components/ui/Button/Action'
import { GrapeLoader } from '$/components/ui/GrapeLoading'
import { useReplaceVideoURL } from '$/hooks/useReplaceVideoURL'
import { extractPreviewFrame } from '$/lib/video/video-frame'
import { useProductionEstimateStore } from '$/stores/productionEstimateStore'
import { CardHeader } from '../CardHeader'
import { tw } from './tw'

export function FileUploader() {
	const { file, isExtracting } = useProductionEstimateStore(
		useShallow((s) => ({
			file: s.file,
			isExtracting: s.isExtracting,
		})),
	)

	const previewVideoRef = useProductionEstimateStore((s) => s.previewVideoRef)

	const setState = useProductionEstimateStore((s) => s.setState)
	const setPreviewScrubbing = useProductionEstimateStore((s) => s.setPreviewScrubbing)
	const updateRef = useProductionEstimateStore((s) => s.updateRef)

	const { replaceVideoURL } = useReplaceVideoURL()
	const inputRef = useRef<HTMLInputElement>(null)

	const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const selectedFile = event.target.files?.[0]
		if (selectedFile) {
			handleFileSelect(selectedFile)
		}
	}

	const handleDrop = (event: React.DragEvent) => {
		event.preventDefault()
		const selectedFile = event.dataTransfer.files?.[0]
		if (selectedFile) {
			handleFileSelect(selectedFile)
		}
	}

	const handleDragOver = (event: React.DragEvent) => {
		event.preventDefault()
	}

	const handleFileSelect = useCallback(
		async (selectedFile: File) => {
			updateRef('previewVideoRef', null)
			setState('file', selectedFile)
			setState('previewFramePosition', 0)
			setState('previewVideoDurationS', null)
			setState('previewThumbnailUrl', null)
			setPreviewScrubbing(false)
			setState('points', [])
			setState('isPolygonClosed', false)
			setState('hoverPoint', null)
			setState('draggedPointId', null)
			setState('result', null)
			setState('notice', null)
			setState('isExtracting', true)
			setState('isPreviewFrameLoading', false)
			replaceVideoURL(selectedFile)

			try {
				const extractedFrame = await extractPreviewFrame(selectedFile, 0)
				setState('frameUrl', extractedFrame.dataUrl)
				setState('previewThumbnailUrl', extractedFrame.dataUrl)
				setState('previewVideoDurationS', extractedFrame.durationS)
				if (extractedFrame.videoRef) {
					previewVideoRef.current = extractedFrame.videoRef
				}
				setState('currentStep', 2)
			} catch (frameError) {
				setState('notice', {
					type: 'error',
					message:
						frameError instanceof Error
							? frameError.message
							: 'Erro ao extrair o primeiro frame do arquivo.',
				})
			} finally {
				setState('isExtracting', false)
			}
		},
		[previewVideoRef, setState, replaceVideoURL, setPreviewScrubbing, updateRef],
	)

	return (
		<>
			<CardHeader title='Etapa 1: Enviar arquivo' subtitle='Selecione um vídeo do parreiral' />
			<div className='size-full'>
				<input
					id='video-upload'
					ref={inputRef}
					type='file'
					accept='video/*'
					onChange={handleFileChange}
					className='hidden'
				/>
				<label
					htmlFor='video-upload'
					onDrop={handleDrop}
					onDragOver={handleDragOver}
					className={tw.label}
				>
					{isExtracting ? (
						<div className={tw.loadingContainer}>
							<GrapeLoader />
							<p className={tw.textBase}>Extraindo frame...</p>
						</div>
					) : (
						<>
							<div className={tw.iconContainer}>
								<LucideUpload className='h-6 w-6 text-cyan-500' />
							</div>
							{file ? (
								<div className='text-center'>
									<p className='font-medium text-foreground'>{file.name}</p>
									<p className={tw.textBase}>Clique para trocar</p>
								</div>
							) : (
								<div className='text-center'>
									<p className={tw.textBase}>Arraste um arquivo ou clique para selecionar</p>
								</div>
							)}
							<ButtonAction
								onClick={() => {
									inputRef.current?.click()
								}}
								title='Selecionar Arquivo'
								className={{ container: tw.submit }}
							/>
							{file ? (
								<ButtonAction
									onClick={() => {
										handleFileSelect(file)
									}}
									title='Continuar'
									className={{ container: tw.continue }}
								/>
							) : null}
						</>
					)}
				</label>
			</div>
		</>
	)
}
