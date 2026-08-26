import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { env } from '$/env'
import { deleteCookies, getCookies } from '$/lib/auth/cookies'
import { revokeRefreshToken } from '$/lib/auth/keycloak'

const appUrl = env.APP_URL
const cookiesList = ['access_token', 'refresh_token', 'id_token']

export async function GET(request: NextRequest) {
	const refreshToken = getCookies(request, cookiesList.slice(1, 2))[0]

	if (refreshToken) {
		await revokeRefreshToken(refreshToken)
	}

	const response = NextResponse.redirect(new URL('/', appUrl))

	deleteCookies(response, cookiesList)

	return response
}
