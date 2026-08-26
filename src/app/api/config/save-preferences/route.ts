import { NextResponse } from 'next/server'
import type {
	ConfigLimitsGetResponse,
	ConfigPhenologicalStageGetResponse,
} from '$/interfaces/responses/config'
import type { ErrorResponse } from '$/interfaces/responses/errorResponse'
import { logger } from '$/logger'

export async function PUT(request: Request) {
	const url = `${process.env.API_URL}/config/harvest`

	try {
		const body = await request.json()

		const responseLimits = await fetch(`${url}/limits`, {
			body: JSON.stringify(body.limits),
			method: 'PUT',
			headers: {
				'Content-Type': 'application/json',
			},
		})
		const responsePhenologicalStage = await fetch(`${url}/stage`, {
			body: JSON.stringify(body.phenologicalStage),
			method: 'PUT',
			headers: {
				'Content-Type': 'application/json',
			},
		})

		if (!responseLimits.ok || !responsePhenologicalStage.ok) {
			const errorLimits: ErrorResponse = await responseLimits.json()
			const errorPhenologicalStage: ErrorResponse = await responsePhenologicalStage.json()
			const errorLimitsStatus = responseLimits.status
			const errorPhenologicalStageStatus = responsePhenologicalStage.status

			logger({
				level: 'warn',
				scope: 'SERVER',
				resource: 'PUT /config/save-preferences',
				message: (errorLimits.error + errorPhenologicalStage.error).trim(),
				url,
			})

			return NextResponse.json([errorLimits, errorPhenologicalStage], {
				status: Math.max(errorLimitsStatus, errorPhenologicalStageStatus),
			})
		}
		const limits: ConfigLimitsGetResponse = await responseLimits.json()
		const phenologicalStage: ConfigPhenologicalStageGetResponse =
			await responsePhenologicalStage.json()

		const combinedResponse = { limits, phenologicalStage }
		return NextResponse.json(combinedResponse, { status: 200 })
	} catch (error) {
		const errorResponse = NextResponse.json(
			{ message: 'Erro ao buscar se comunicar com o servidor' },
			{ status: 500 },
		)
		logger({
			level: 'error',
			scope: 'SERVER',
			resource: 'PUT /config/save-preferences',
			message: (error as Error)?.message,
			error: (error as Error)?.message,
			url,
		})
		throw errorResponse
	}
}
