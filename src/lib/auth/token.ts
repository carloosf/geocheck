import { createRemoteJWKSet, jwtVerify } from 'jose'
import { env } from '$/env'
import type { KeycloakToken } from '$/interfaces/responses/keycloak'

export async function verifyToken(token: string) {
	const JWKS = createRemoteJWKSet(new URL(`${env.KEYCLOAK_ISSUER}/protocol/openid-connect/certs`))

	try {
		const { payload } = await jwtVerify<KeycloakToken>(token, JWKS, {
			issuer: env.KEYCLOAK_ISSUER,
			algorithms: ['RS256'],
		})

		if (payload.azp !== env.KEYCLOAK_CLIENT_ID) {
			return { valid: false, reason: 'invalid_client' }
		}

		return { valid: true, payload }
	} catch (err: unknown) {
		if ((err as { code: string }).code === 'ERR_JWT_EXPIRED') {
			return { valid: false, reason: 'expired' }
		}

		return { valid: false, reason: 'invalid' }
	}
}
