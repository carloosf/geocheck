import type { JWTPayload } from 'jose'

export interface KeycloakTokenResponse {
	access_token: string
	expires_in: number
	refresh_expires_in?: number
	refresh_token: string
	token_type: 'Bearer'
	id_token?: string
	not_before_policy?: number
	session_state?: string
	scope?: string
}

export type ApiRoles =
	| 'data:read'
	| 'data:write'
	| 'data:delete'
	| 'user:read'
	| 'user:write'
	| 'user:delete'

export interface KeycloakToken extends JWTPayload {
	realm_access?: {
		roles: string[]
	}
	resource_access?: {
		'front-client': {
			roles: ApiRoles[]
		}
	}
	scope?: string
	email_verified?: boolean
	name?: string
	preferred_username?: string
	given_name?: string
	family_name?: string
	email?: string
	typ: string
	azp: string
	sid: string
	acr: string
}
