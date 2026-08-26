import type { KeycloakTokenResponse } from '$/interfaces/responses/keycloak'

let refreshPromise: Promise<KeycloakTokenResponse> | null = null

export async function withRefreshLock(
	fn: () => Promise<KeycloakTokenResponse>,
): Promise<KeycloakTokenResponse> {
	refreshPromise ??= Promise.resolve()
		.then(fn)
		.finally(() => {
			refreshPromise = null
		})

	return refreshPromise
}
