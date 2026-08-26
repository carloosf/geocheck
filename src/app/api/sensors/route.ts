import { NextResponse } from 'next/server'
import { logger } from '$/logger'

export async function GET() {
	const url = `${process.env.API_URL}/sensors`

	try {
		const response = await fetch(url)
		const measurements = await response.json()
		return NextResponse.json(measurements, { status: response.status })
	} catch (error) {
		console.error('Erro ao se comunicar com o servidor:', error)
		const errorResponse = NextResponse.json(
			{ message: 'Erro ao buscar se comunicar com o servidor' },
			{ status: 500 },
		)
		logger({
			level: 'error',
			scope: 'SERVER',
			resource: 'GET /sensors',
			message: (error as Error)?.message,
			error: (error as Error)?.message,
			url,
		})
		throw errorResponse
	}
}
