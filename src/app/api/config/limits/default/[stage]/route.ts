import { type NextRequest, NextResponse } from 'next/server'
import type { ConfigLimitsGetResponse } from '$/interfaces/responses/config'
import { logger } from '$/logger'

export async function GET(
	_req: NextRequest,
	ctx: RouteContext<'/api/config/limits/default/[stage]'>,
) {
	const url = `${process.env.API_URL}/config/harvest/limits/default`
	const { stage } = await ctx.params
	try {
		const response = await fetch(`${url}/${stage}`)
		const limits: ConfigLimitsGetResponse = await response.json()
		return NextResponse.json(limits, { status: response.status })
	} catch (error) {
		const errorResponse = NextResponse.json(
			{ message: 'Erro ao buscar se comunicar com o servidor' },
			{ status: 500 },
		)
		logger({
			level: 'error',
			scope: 'SERVER',
			resource: 'GET /config/limits/default',
			message: (error as Error)?.message,
			error: (error as Error)?.message,
			url,
		})
		throw errorResponse
	}
}
