import { useCallback } from 'react'
import type { NotificationsGetResponse } from '$/interfaces/responses/notifications'
import { useNotificationsStore } from '$/stores/notificationsStore'

export function useFetchNotificationsData() {
	const { setState } = useNotificationsStore()

	const fetchLastNotifications = useCallback(
		async (limit?: number) => {
			try {
				return await fetch('/api/notification').then(async (response) => {
					try {
						const data: NotificationsGetResponse[] = await response.json()
						setState('lastNotifications', data.slice(0, limit))
						return response
					} catch {
						return response
					}
				})
			} catch (error) {
				return error as Response
			}
		},
		[setState],
	)

	const fetchNotifications = useCallback(
		async (limit: number, offset: number) => {
			try {
				return await fetch(`/api/notification?limit=${limit}&offset=${offset}`).then(
					async (response) => {
						try {
							const data: NotificationsGetResponse[] = await response.json()
							setState('notifications', data)
							const total = response.headers.get('Content-Range')?.split('/')[1]
							if (total) {
								setState('totalNotifications', Number(total))
							}
							return response
						} catch {
							setState('filtredNotifications', [])
							setState('totalNotifications', 0)
							return response
						}
					},
				)
			} catch (error) {
				setState('filtredNotifications', [])
				setState('totalNotifications', 0)
				return error as Response
			}
		},
		[setState],
	)

	return { fetchNotifications, fetchLastNotifications }
}
