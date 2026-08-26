import type { ExtractedVideoFrame } from '$/interfaces/types'
import { clamp01, getVideoPreviewTimestamp, parseNullableHeaderNumber } from './video-metadata'

const videoFrameEndpoint = '/api/video-frame'

export function extractVideoFrame(file: File, position = 0): Promise<ExtractedVideoFrame> {
	return new Promise((resolve, reject) => {
		const video = document.createElement('video')
		const objectUrl = URL.createObjectURL(file)
		const maxWaitMs = 10000

		video.preload = 'auto'
		video.muted = true
		video.playsInline = true

		let settled = false
		let captureStarted = false
		let targetTime = 0.05
		let waitForSeek = true

		const cleanup = () => {
			window.clearTimeout(timeoutId)
			URL.revokeObjectURL(objectUrl)
			video.onloadedmetadata = null
			video.onloadeddata = null
			video.onseeked = null
			video.onerror = null
			video.oncanplay = null
		}

		const finish = (fn: () => void) => {
			if (settled) {
				return
			}
			settled = true
			try {
				fn()
			} finally {
				cleanup()
			}
		}

		const fail = (message: string) => {
			finish(() => reject(new Error(message)))
		}

		const drawCurrentFrame = () => {
			if (video.readyState < 2 || video.videoWidth <= 0 || video.videoHeight <= 0) {
				return false
			}

			const canvas = document.createElement('canvas')
			canvas.width = video.videoWidth
			canvas.height = video.videoHeight
			const ctx = canvas.getContext('2d')
			if (!ctx) {
				fail('Erro ao criar canvas')
				return true
			}

			try {
				ctx.drawImage(video, 0, 0)
				finish(() =>
					resolve({
						dataUrl: canvas.toDataURL('image/jpeg'),
						durationS:
							Number.isFinite(video.duration) && video.duration > 0 ? video.duration : null,
						fps: null,
						frameCount: null,
						videoRef: null,
					}),
				)
			} catch {
				fail('O navegador não conseguiu renderizar um frame deste vídeo.')
			}
			return true
		}

		const requestCapture = () => {
			if (captureStarted || settled) {
				return
			}
			captureStarted = true

			const capture = () => {
				if (settled) {
					return
				}
				if (!drawCurrentFrame()) {
					window.setTimeout(capture, 80)
				}
			}

			const requestVideoFrameCallback = (
				video as HTMLVideoElement & {
					requestVideoFrameCallback?: (callback: () => void) => number
				}
			).requestVideoFrameCallback

			if (typeof requestVideoFrameCallback === 'function') {
				requestVideoFrameCallback.call(video, () => capture())
				return
			}

			requestAnimationFrame(() => capture())
		}

		const timeoutId = window.setTimeout(() => {
			fail('Tempo esgotado ao extrair o frame do arquivo.')
		}, maxWaitMs)

		video.onloadedmetadata = () => {
			targetTime = getVideoPreviewTimestamp(video.duration, position)
			waitForSeek = targetTime > 0.01
			try {
				if (waitForSeek) {
					video.currentTime = targetTime
				} else {
					requestCapture()
				}
			} catch {
				fail('Erro ao posicionar o vídeo no frame solicitado.')
			}
		}

		video.onloadeddata = () => {
			if (!waitForSeek && (video.duration === 0 || video.readyState >= 2)) {
				requestCapture()
			}
		}

		video.onseeked = () => {
			requestCapture()
		}

		video.oncanplay = () => {
			if (!waitForSeek) {
				requestCapture()
			}
		}

		video.onerror = () => {
			const unsupported = video.error?.code === 4
			fail(
				unsupported
					? 'Formato de vídeo não suportado pelo Chrome.'
					: 'Erro ao carregar o vídeo no navegador.',
			)
		}

		video.src = objectUrl
		video.load()
	})
}

function blobToDataUrl(blob: Blob): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader()
		reader.onload = () => {
			if (typeof reader.result === 'string') {
				resolve(reader.result)
				return
			}
			reject(new Error('Resposta de imagem inválida.'))
		}
		reader.onerror = () => reject(new Error('Erro ao ler frame extraído.'))
		reader.readAsDataURL(blob)
	})
}

export async function extractVideoFrameFromServer(
	file: File | null,
	position = 0,
	videoRef: string | null = null,
): Promise<ExtractedVideoFrame> {
	const formData = new FormData()
	if (file) {
		formData.append('file', file)
	}
	if (videoRef) {
		formData.append('video_ref', videoRef)
	}
	formData.append('position', clamp01(position).toString())

	const response = await fetch(videoFrameEndpoint, {
		method: 'POST',
		body: formData,
	})

	if (!response.ok) {
		const payload = await response.json().catch(() => null)
		const message =
			payload && typeof payload === 'object' && 'error' in payload
				? String(payload.error)
				: 'Erro ao extrair o frame no servidor.'
		throw new Error(message)
	}

	return {
		dataUrl: await blobToDataUrl(await response.blob()),
		durationS: parseNullableHeaderNumber(response.headers, 'x-video-duration-s'),
		fps: parseNullableHeaderNumber(response.headers, 'x-video-fps'),
		frameCount: parseNullableHeaderNumber(response.headers, 'x-video-frame-count'),
		videoRef: response.headers.get('x-video-ref'),
	}
}

export async function extractPreviewFrame(file: File, position = 0): Promise<ExtractedVideoFrame> {
	try {
		return await extractVideoFrame(file, position)
	} catch (localFrameError) {
		try {
			return await extractVideoFrameFromServer(file, position)
		} catch (serverFrameError) {
			const localMessage =
				localFrameError instanceof Error
					? localFrameError.message
					: 'o navegador não conseguiu decodificar o vídeo'
			const serverMessage =
				serverFrameError instanceof Error
					? serverFrameError.message
					: 'o servidor não conseguiu extrair o frame'
			throw new Error(`${localMessage} Fallback no servidor falhou: ${serverMessage}`)
		}
	}
}
