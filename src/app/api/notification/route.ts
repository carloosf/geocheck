import { type NextRequest, NextResponse } from 'next/server'
import { logger } from '$/logger'

export async function GET(request: NextRequest) {
	const searchParams = request.nextUrl.searchParams
	const offset = searchParams.get('offset') ?? '0'
	const limit = searchParams.get('limit') ?? ''
	const id = searchParams.get('id') ?? ''
	const idParam = id ? `&id=${id}` : ''
	const limitParam = limit ? `&limit=${limit}` : ''
	const url = `${process.env.API_URL}/notifications?offset=${offset}${idParam}${limitParam}`

	try {
		const response = await fetch(url)
		const notifications = await response.json()

		if (!response.ok) {
			throw new Error(JSON.stringify({ status: response.status, data: notifications }))
		}

		// Forward selected headers from the upstream response to the client.
		// We avoid forwarding hop-by-hop headers and `set-cookie` here.
		const forwardedHeaders = new Headers()
		const hopByHop = new Set([
			'connection',
			'keep-alive',
			'proxy-authenticate',
			'proxy-authorization',
			'te',
			'trailers',
			'transfer-encoding',
			'upgrade',
		])

		for (const [key, value] of response.headers) {
			const lower = key.toLowerCase()
			if (hopByHop.has(lower)) continue
			// skip Set-Cookie forwarding here; handle cookies explicitly if needed
			if (lower === 'set-cookie') continue
			forwardedHeaders.set(key, value)
		}

		// Ensure the browser can read custom headers by exposing them via CORS.
		const expose = Array.from(forwardedHeaders.keys()).join(', ')
		if (expose) forwardedHeaders.set('Access-Control-Expose-Headers', expose)

		return NextResponse.json(notifications, {
			status: response.status,
			headers: forwardedHeaders,
		})
	} catch (error) {
		try {
			const parsedError = JSON.parse((error as Error).message)
			return NextResponse.json(parsedError.data, { status: parsedError.status })
		} catch (error) {
			const errorResponse = NextResponse.json(
				{ message: 'Erro ao buscar se comunicar com o servidor' },
				{ status: 500 },
			)
			logger({
				level: 'error',
				scope: 'SERVER',
				resource: 'PUT /notification',
				message: (error as Error)?.message,
				error: (error as Error)?.message,
				url,
			})
			throw errorResponse
		}
	}
}
