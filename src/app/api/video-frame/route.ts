import { NextResponse } from 'next/server'
import { copyResponseHeaders, fetchBackend } from '$/lib/backend/client'
import { getBackendVideoFrameEndpoint } from '$/lib/backend/config'
import { extractBackendErrorMessage, readJson } from '$/lib/backend/errors'
import { getFormDataString } from '$/utils/formData'

const backendVideoFrameEndpoint = getBackendVideoFrameEndpoint()

function buildVideoFrameFormData({
	file,
	position,
	videoRef,
}: {
	file: Blob | null
	position: string | null
	videoRef: string | null
}): FormData {
	const formData = new FormData()
	if (file) {
		formData.append('video', file, 'uploaded-video.mp4')
	}
	if (videoRef !== null) {
		formData.append('video_ref', videoRef)
	}
	if (position !== null) {
		formData.append('position', position)
	}
	return formData
}

export async function POST(request: Request) {
	try {
		const formData = await request.formData()
		const file = formData.get('file')
		const position = getFormDataString(formData, 'position')
		const videoRef = getFormDataString(formData, 'videoRef')

		if (!file && !videoRef) {
			return NextResponse.json(
				{ error: 'Arquivo de vídeo ou referência do vídeo é obrigatório' },
				{ status: 400 },
			)
		}

		if (file && !(file instanceof Blob)) {
			return NextResponse.json({ error: 'Arquivo inválido enviado ao servidor' }, { status: 400 })
		}

		const response = await fetchBackend(backendVideoFrameEndpoint, {
			method: 'POST',
			body: buildVideoFrameFormData({
				file: file instanceof Blob ? file : null,
				position,
				videoRef,
			}),
		})

		if (!response.ok) {
			const payload = await readJson(response)
			return NextResponse.json(
				{
					error: extractBackendErrorMessage(
						payload,
						'Erro ao extrair o primeiro frame no servidor.',
					),
				},
				{ status: response.status },
			)
		}

		const headers = copyResponseHeaders(response, [
			'x-video-ref',
			'x-video-duration-s',
			'x-video-fps',
			'x-video-frame-count',
		])
		headers.set('content-type', response.headers.get('content-type') || 'image/jpeg')
		headers.set('cache-control', 'no-store')

		return new NextResponse(response.body, {
			status: response.status,
			headers,
		})
	} catch (error) {
		return NextResponse.json(
			{
				error:
					error instanceof Error
						? `Não foi possível acionar o backend de vídeo: ${error.message}`
						: 'Não foi possível acionar o backend de vídeo.',
			},
			{ status: 500 },
		)
	}
}
