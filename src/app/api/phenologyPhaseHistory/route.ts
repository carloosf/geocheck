import { NextResponse } from 'next/server'
import type { ErrorResponse } from '$/interfaces/responses/errorResponse'
import type { PhenologyStageResponse } from '$/interfaces/responses/phenologyPhase'
import { logger } from '$/logger'

export async function GET() {
	const url = `${process.env.API_URL}/phenologicalStages`

	try {
		const response = await fetch(url)

		if (!response.ok) {
			const error: ErrorResponse = await response.json()
			logger({
				level: 'warn',
				scope: 'SERVER',
				resource: 'GET /phenologicalStages',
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

		const data: PhenologyStageResponse[] = await response.json()

		return NextResponse.json(data)
	} catch (error) {
		logger({
			level: 'error',
			scope: 'SERVER',
			resource: 'GET /phenologicalStage',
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
