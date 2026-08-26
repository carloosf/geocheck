import crypto from 'node:crypto'
import { NextResponse } from 'next/server'
import { setCookie } from '$/lib/auth/cookies'
import { getLoginUrl } from '$/lib/auth/keycloak'
import { generatePKCE } from '$/lib/auth/pkce'

export async function GET() {
	const { codeVerifier, codeChallenge } = generatePKCE()
	const state = crypto.randomUUID()

	const response = NextResponse.redirect(getLoginUrl(codeChallenge, state))

	setCookie(response, 'pkce_code_verifier', codeVerifier, 5 * 60)
	setCookie(response, 'oauth_state', state, 5 * 60)

	return response
}
