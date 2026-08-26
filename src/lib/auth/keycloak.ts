import { env } from '$/env'
import type { KeycloakTokenResponse } from '$/interfaces/responses/keycloak'

const issuer = env.KEYCLOAK_ISSUER
const clientId = env.KEYCLOAK_CLIENT_ID
const clientSecret = env.KEYCLOAK_CLIENT_SECRET
const appUrl = env.APP_URL

export function getLoginUrl(codeChallenge: string, state: string) {
	const params = new URLSearchParams({
		client_id: clientId,
		response_type: 'code',
		scope: 'openid profile email',
		redirect_uri: `${appUrl}/api/auth/callback`,
		code_challenge: codeChallenge,
		code_challenge_method: 'S256',
		state,
	})

	return `${issuer}/protocol/openid-connect/auth?${params}`
}

export async function exchangeCodeForToken(
	code: string,
	codeVerifier: string,
): Promise<KeycloakTokenResponse> {
	const response = await fetch(`${issuer}/protocol/openid-connect/token`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		body: new URLSearchParams({
			grant_type: 'authorization_code',
			code,
			client_id: clientId,
			client_secret: clientSecret,
			redirect_uri: `${appUrl}/api/auth/callback`,
			code_verifier: codeVerifier,
		}),
	})

	return response.json()
}

export async function refreshAccessToken(refreshToken: string): Promise<KeycloakTokenResponse> {
	const response = await fetch(`${issuer}/protocol/openid-connect/token`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		body: new URLSearchParams({
			grant_type: 'refresh_token',
			client_id: clientId,
			client_secret: clientSecret,
			refresh_token: refreshToken,
		}),
	})

	if (!response.ok) {
		throw new Error('Failed to refresh token')
	}

	return response.json()
}

export async function revokeRefreshToken(refreshToken: string) {
	await fetch(`${env.KEYCLOAK_ISSUER}/protocol/openid-connect/revoke`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
		},
		body: new URLSearchParams({
			token: refreshToken,
			token_type_hint: 'refresh_token',
			client_id: env.KEYCLOAK_CLIENT_ID,
			client_secret: env.KEYCLOAK_CLIENT_SECRET,
		}),
	})
}
