import { type NextRequest, NextResponse } from 'next/server'
import { env } from '$/env'
import { deleteCookies, getCookies, setCookie } from '$/lib/auth/cookies'
import { exchangeCodeForToken } from '$/lib/auth/keycloak'

const cookiesList = ['oauth_state', 'pkce_code_verifier']
const appUrl = env.APP_URL

export async function GET(request: NextRequest) {
	const code = request.nextUrl.searchParams.get('code')
	const state = request.nextUrl.searchParams.get('state')

	const cookies = getCookies(request, cookiesList)
	const storedState = cookies[0]
	const codeVerifier = cookies[1]

	if (!code || !state) {
		return NextResponse.redirect(new URL('/', appUrl))
	}
	try {
		if (!storedState || state !== storedState) {
			throw new Error('Invalid OAuth state')
		}

		if (!codeVerifier) {
			throw new Error('Missing PKCE verifier')
		}
	} catch (error) {
		console.warn(error)
		const response = NextResponse.redirect(new URL('/', appUrl))

		deleteCookies(response, cookiesList)

		return response
	}

	const tokenSet = await exchangeCodeForToken(code, codeVerifier)
	const response = NextResponse.redirect(new URL('/sensoriamento-de-solo/mapa-de-calor', appUrl))

	if (tokenSet.id_token) {
		setCookie(response, 'id_token', tokenSet.id_token, tokenSet.expires_in)
	}
	setCookie(response, 'access_token', tokenSet.access_token, tokenSet.expires_in)
	setCookie(
		response,
		'refresh_token',
		tokenSet.refresh_token,
		tokenSet.refresh_expires_in ?? 60 * 60 * 24 * 2,
	)

	deleteCookies(response, cookiesList)

	return response
}
