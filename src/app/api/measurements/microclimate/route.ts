import { type NextRequest, NextResponse } from 'next/server'
import { logger } from '$/logger'

export async function GET(request: NextRequest) {
	const searchParams = request.nextUrl.searchParams
	const day = searchParams.get('day') ?? ''
	const hour = searchParams.get('hour') ?? ''
	const sensorId = searchParams.get('sensorId') ?? ''
	const url = `${process.env.API_URL}/measurements/microclimate?day=${day}&hour=${hour}&sensorId=${sensorId}`

	try {
		const response = await fetch(url)
		const measurements = await response.json()

		if (!response.ok) {
			logger({
				level: 'warn',
				scope: 'SERVER',
				resource: 'GET /measurements/microclimate',
				message: measurements.error,
				url,
			})
			throw new Error(JSON.stringify({ status: response.status, data: measurements }))
		}

		return NextResponse.json(measurements, { status: response.status })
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
				resource: 'GET /measurements/microclimate',
				message: (error as Error)?.message,
				error: (error as Error)?.message,
				url,
			})
			throw errorResponse
		}
	}
}
