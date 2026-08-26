import { type NextRequest, NextResponse } from 'next/server'
import { logger } from '$/logger'

export async function GET(request: NextRequest) {
	const searchParams = request.nextUrl.searchParams
	const sensorTypeId = searchParams.get('sensorTypeId') ?? ''
	const url = `${process.env.API_URL}/sensors/${sensorTypeId}/datasheet`

	try {
		const response = await fetch(url)
		const datasheetBlob = await response.blob()

		let filename = 'sensor_datasheet.pdf'
		const contentDisposition = response.headers.get('Content-Disposition')

		if (contentDisposition) {
			const filenameMatch = /filename\*?=(?:UTF-8'')?["']?([^;"']+)["']?/i.exec(contentDisposition)
			if (filenameMatch?.[1]) {
				filename = decodeURIComponent(filenameMatch[1])
			}
		}

		const headers = new Headers()
		headers.append('Content-Type', 'application/pdf')
		headers.append('Content-Disposition', `attachment; filename="${filename}"`)
		headers.append('Content-Length', datasheetBlob.size.toString())

		return new Response(datasheetBlob, { headers })
	} catch (error) {
		const errorResponse = NextResponse.json(
			{ message: 'Erro ao buscar se comunicar com o servidor' },
			{ status: 500 },
		)
		logger({
			level: 'error',
			scope: 'SERVER',
			resource: 'PUT /sensors/datasheet',
			message: (error as Error)?.message,
			error: (error as Error)?.message,
			url,
		})
		throw errorResponse
	}
}
