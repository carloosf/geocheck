import { type NextRequest, NextResponse } from 'next/server'
import { getCookies } from '$/lib/auth/cookies'
import { verifyToken } from '$/lib/auth/token'
import { logger } from '$/logger'

export async function GET(request: NextRequest) {
	const cookies = getCookies(request, ['access_token'])
	const accessToken = cookies[0]

	if (!accessToken) {
		logger({
			level: 'warn',
			scope: 'SERVER',
			resource: 'GET access_token',
			message: 'Access Token not found',
		})
		return NextResponse.json(
			{
				message: 'Access Token not found',
				status: 401,
				timestamp: new Date().toISOString(),
			},
			{ status: 401 },
		)
	}

	const result = await verifyToken(accessToken)

	return NextResponse.json(result.payload)
}
