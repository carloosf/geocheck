import { DateTime } from 'luxon'
import { NextResponse } from 'next/server'
import { logger } from '$/logger'

export async function GET() {
	const url = `${process.env.API_URL}/recommendations?day=${DateTime.now().minus({ day: 1 }).toFormat('dd/MM/yyyy')}`

	try {
		const response = await fetch(url)
		const recommendations = await response.json()
		return NextResponse.json(recommendations, { status: response.status })
	} catch (error) {
		console.error('Erro ao se comunicar com o servidor:', error)
		const errorResponse = NextResponse.json(
			{ message: 'Erro ao buscar se comunicar com o servidor' },
			{ status: 500 },
		)
		logger({
			level: 'error',
			scope: 'SERVER',
			resource: 'GET /recommendations',
			message: (error as Error)?.message,
			error: (error as Error)?.message,
			url,
		})
		throw errorResponse
	}
}
