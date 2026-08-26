import { type NextRequest, NextResponse } from 'next/server'
import type { ErrorResponse } from '$/interfaces/responses/errorResponse'
import type { EvapotranspirationResponse } from '$/interfaces/responses/evapotranspiration'
import { logger } from '$/logger'
import { formatDate } from '$/utils/date'

export async function GET(request: NextRequest) {
	const searchParams = request.nextUrl.searchParams
	const startDate = searchParams.get('startDate') ?? ''
	const endDate = searchParams.get('endDate') ?? ''

	const url = `${process.env.API_URL}/evapotranspiration?startDate=${formatDate(startDate)}&endDate=${formatDate(endDate)}`

	try {
		const response = await fetch(url)

		if (!response.ok) {
			const error: ErrorResponse = await response.json()
			logger({
				level: 'warn',
				scope: 'SERVER',
				resource: 'PUT /evapotranspiration',
				message: JSON.stringify(error),
				url,
			})
			return NextResponse.json(
				{
					message: error.error ?? 'Erro na API externa',
					status: error.status ?? 500,
					timestamp: error.timestamp ?? new Date().toISOString(),
				},
				{ status: response.status },
			)
		}

		const data: EvapotranspirationResponse[] = await response.json()

		return NextResponse.json(data)
	} catch (error) {
		logger({
			level: 'error',
			scope: 'SERVER',
			resource: 'GET /evapotranspiration',
			message: (error as Error)?.message,
			error: (error as Error)?.message,
			url,
		})
		throw NextResponse.json(
			{ message: 'Erro inesperado ao processar a requisição' },
			{ status: 500 },
		)
	}
}
