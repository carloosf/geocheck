import { useCallback } from 'react'
import type { ConfigLimitsDefaultGetResponse } from '$/interfaces/responses/config'
import { useLimitsStore } from '$/stores/limitStore'

export function useDefaultLimits() {
	const { setState } = useLimitsStore()

	const getDefaultLimits = useCallback(
		async (stage: string) => {
			try {
				return await fetch(`/api/config/limits/default/${stage}`).then(async (response) => {
					const body: ConfigLimitsDefaultGetResponse = await response.json()
					const bodyKeys = Object.keys(body) as Array<keyof ConfigLimitsDefaultGetResponse>

					for (const key of bodyKeys) {
						setState(key, body[key] ? body[key] : '')
					}
				})
			} catch (error) {
				return error as Response
			}
		},
		[setState],
	)

	return { getDefaultLimits }
}
