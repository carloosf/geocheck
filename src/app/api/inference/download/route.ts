import { NextResponse } from 'next/server'
import { fetchBackend } from '$/lib/backend/client'
import { getBackendCountEndpoint, getBackendRuntimeArtifactUrl } from '$/lib/backend/config'
import { buildCountVideoFormData } from '$/lib/backend/count'
import { extractBackendErrorMessage, readJson, readText } from '$/lib/backend/errors'
import { getFormDataString } from '$/utils/formData'

const backendCountEndpoint = getBackendCountEndpoint()

function buildDownloadFilename(artifactRef: string): string {
	const extension = artifactRef.split('.').pop()?.toLowerCase() || 'mp4'
	const now = new Date()
	const year = now.getFullYear()
	const month = String(now.getMonth() + 1).padStart(2, '0')
	const day = String(now.getDate()).padStart(2, '0')
	const hours = String(now.getHours()).padStart(2, '0')
	const minutes = String(now.getMinutes()).padStart(2, '0')
	const seconds = String(now.getSeconds()).padStart(2, '0')
	return `${hours}-${minutes}-${seconds}-${year}-${month}-${day}-video.${extension}`
}

function getAnnotatedVideoRef(payload: unknown): string {
	if (
		!payload ||
		typeof payload !== 'object' ||
		!('annotated_video_ref' in payload) ||
		typeof payload.annotated_video_ref !== 'string'
	) {
		return ''
	}
	return payload.annotated_video_ref
}

export async function POST(request: Request) {
	try {
		const formData = await request.formData()
		const file = formData.get('file')
		const roi = getFormDataString(formData, 'roi')
		const countSensitivity = getFormDataString(formData, 'count_sensitivity')

		if (!file || !roi) {
			return NextResponse.json(
				{ error: 'Arquivo e área de contagem são obrigatórios' },
				{ status: 400 },
			)
		}

		if (!(file instanceof Blob)) {
			return NextResponse.json({ error: 'Arquivo inválido enviado ao servidor' }, { status: 400 })
		}

		const countResponse = await fetchBackend(backendCountEndpoint, {
			method: 'POST',
			body: buildCountVideoFormData(file, roi, countSensitivity || 'padrao', {
				saveAnnotated: true,
			}),
		})

		const countPayload = await readJson(countResponse)
		if (!countResponse.ok) {
			return NextResponse.json(
				{
					error: extractBackendErrorMessage(countPayload, 'Erro ao gerar o vídeo anotado'),
				},
				{ status: countResponse.status },
			)
		}

		const annotatedVideoRef = getAnnotatedVideoRef(countPayload)
		if (!annotatedVideoRef) {
			return NextResponse.json(
				{ error: 'A API não retornou um vídeo anotado para download.' },
				{ status: 502 },
			)
		}

		const artifactResponse = await fetchBackend(getBackendRuntimeArtifactUrl(annotatedVideoRef))
		if (!artifactResponse.ok) {
			const message = await readText(artifactResponse)
			return NextResponse.json(
				{ error: message || 'Erro ao baixar o vídeo anotado da API.' },
				{ status: artifactResponse.status },
			)
		}

		const headers = new Headers()
		headers.set('content-type', artifactResponse.headers.get('content-type') || 'video/mp4')
		const contentLength = artifactResponse.headers.get('content-length')
		if (contentLength) {
			headers.set('content-length', contentLength)
		}
		headers.set(
			'content-disposition',
			`attachment; filename="${buildDownloadFilename(annotatedVideoRef)}"`,
		)
		headers.set('cache-control', 'no-store')

		return new NextResponse(artifactResponse.body, {
			status: 200,
			headers,
		})
	} catch {
		return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
	}
}
