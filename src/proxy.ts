import { type NextRequest, NextResponse } from 'next/server'
import { refreshAccessToken } from '$/lib/auth/keycloak'
import { verifyToken } from '$/lib/auth/token'
import { env } from './env'
import { withRefreshLock } from './lib/auth/authRefreshLock'
import { getCookies, setCookie } from './lib/auth/cookies'

const cookiesList = ['access_token', 'refresh_token']
const appUrl = env.APP_URL

export async function proxy(request: NextRequest) {
	if (process.env.NODE_ENV !== 'production') {
		return NextResponse.next()
	}
	const cookies = getCookies(request, cookiesList)
	const accessToken = cookies[0]
	const refreshToken = cookies[1]

	try {
		if (!refreshToken) {
			throw new Error('There is no refreshed token')
		}

		if (accessToken) {
			const result = await verifyToken(accessToken)

			if (result.valid) {
				return NextResponse.next()
			}

			if (result.reason !== 'expired') {
				throw new Error('Invalid access token')
			}
		}

		const tokenSet = await withRefreshLock(() => refreshAccessToken(refreshToken))

		const newToken = await verifyToken(tokenSet.access_token)

		if (!newToken.valid) {
			throw new Error('Invalid refreshed token')
		}

		const response = NextResponse.next()

		setCookie(response, 'access_token', tokenSet.access_token, tokenSet.expires_in)
		setCookie(
			response,
			'refresh_token',
			tokenSet.refresh_token,
			tokenSet.refresh_expires_in ?? 60 * 60 * 24 * 2,
		)

		return response
	} catch {
		return NextResponse.redirect(new URL('/api/auth/logout', appUrl))
	}
}

export const config = {
	matcher: [
		'/ajuda/:path*',
		'/configuracoes/:path*',
		'/estacao-meteorologica/:path*',
		'/estimativa-de-producao/:path*',
		'/historico-de-notificacoes/:path*',
		'/recomendacoes-agronomicas/:path*',
		'/sensoriamento-de-solo/:path*',
	],
}
