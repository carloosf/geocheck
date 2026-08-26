import { useQuery } from '@tanstack/react-query'
import type { KeycloakToken } from '$/interfaces/responses/keycloak'

export function useAuthorization() {
	const fetchAuthorization = async () => {
		const response = await fetch('/api/auth/authorization')

		if (!response.ok) {
			throw new Error(`Erro HTTP: ${response.status}`)
		}

		const body: KeycloakToken = await response.json()

		return body
	}

	return useQuery({
		queryKey: ['authorization'],
		queryFn: () => fetchAuthorization(),
		placeholderData: undefined,
		refetchInterval: 1000 * 60 * 5, //5 minutos
		staleTime: 1000 * 60 * 5,
	})
}
