import { NextResponse } from 'next/server'
import { copyResponseHeaders, fetchBackend } from '$/lib/backend/client'
import { getBackendRuntimeArtifactUrl } from '$/lib/backend/config'
import { readText } from '$/lib/backend/errors'

export async function GET(
	request: Request,
	context: { params: Promise<{ artifactRef: string[] }> },
) {
	try {
		const { artifactRef } = await context.params
		if (!artifactRef || artifactRef.length === 0) {
			return NextResponse.json({ error: 'artifactRef é obrigatório' }, { status: 400 })
		}

		const headers = new Headers()
		const range = request.headers.get('range')
		if (range) {
			headers.set('range', range)
		}

		const response = await fetchBackend(getBackendRuntimeArtifactUrl(artifactRef.join('/')), {
			headers,
		})

		if (!response.ok) {
			const message = await readText(response)
			return new NextResponse(message || 'Erro ao carregar artefato', {
				status: response.status,
				headers: {
					'content-type': response.headers.get('content-type') || 'text/plain; charset=utf-8',
				},
			})
		}

		const responseHeaders = copyResponseHeaders(response, [
			'content-type',
			'content-length',
			'accept-ranges',
			'content-range',
		])
		responseHeaders.set('cache-control', 'no-store')

		return new NextResponse(response.body, {
			status: response.status,
			headers: responseHeaders,
		})
	} catch {
		return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
	}
}
