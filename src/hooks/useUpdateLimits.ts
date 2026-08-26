'use client'

import { useCallback } from 'react'
import type { ConfigLimitsGetResponse } from '$/interfaces/responses/config'
import { useLimitsStore } from '$/stores/limitStore'

export function useUpdateLimits() {
	const { setState } = useLimitsStore()
	const update = useCallback(async () => {
		try {
			return await fetch('/api/config/limits').then(async (response) => {
				try {
					const body: ConfigLimitsGetResponse = await response.json()
					const bodyKeys = Object.keys(body) as Array<keyof ConfigLimitsGetResponse>

					for (const key of bodyKeys) {
						setState(`${key}Min`, body[key].min ? body[key].min.toString() : '')
						setState(`${key}Max`, body[key].max ? body[key].max.toString() : '')
					}
					return response
				} catch {
					throw response
				}
			})
		} catch (error) {
			return error as Response
		}
	}, [setState])

	return update
}
