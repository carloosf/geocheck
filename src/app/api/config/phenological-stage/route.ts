import { NextResponse } from 'next/server'
import { logger } from '$/logger'

export async function GET() {
	const url = `${process.env.API_URL}/config/harvest/stage`

	try {
		const response = await fetch(url)
		const phenologicalStages = await response.json()
		return NextResponse.json(phenologicalStages, { status: response.status })
	} catch (error) {
		const errorResponse = NextResponse.json(
			{ message: 'Erro ao buscar se comunicar com o servidor' },
			{ status: 500 },
		)
		logger({
			level: 'error',
			scope: 'SERVER',
			resource: 'GET /config/phenological-stage',
			message: (error as Error)?.message,
			error: (error as Error)?.message,
			url,
		})
		throw errorResponse
	}
}
