'use client'

import { DateTime } from 'luxon'
import { useCallback } from 'react'
import { getText } from '$/components/Notification/constants'
import { useNotificationsFilterStore } from '$/stores/notificationsFilterStore'
import { useNotificationsStore } from '$/stores/notificationsStore'

export function useNotificationFilter() {
	const { notifications, setState } = useNotificationsStore()
	const { byText, endDay, endHour, notificationType, startDay, startHour } =
		useNotificationsFilterStore()

	const filterNotifications = useCallback(() => {
		let formattedStartDay: number
		let formattedEndDay: number
		if (startDay) {
			const formattedStartHour = startHour ? startHour.split(':')[0].padStart(2, '0') : ''
			const dayTime = DateTime.fromFormat(startDay, 'yyyy-MM-dd').plus({
				hours: Number(formattedStartHour),
			})
			formattedStartDay = dayTime.toMillis()
		}
		if (endDay) {
			const formattedEndHour = endHour ? endHour.split(':')[0].padStart(2, '0') : '24'
			const dayTime = DateTime.fromFormat(endDay, 'yyyy-MM-dd').plus({
				hours: Number(formattedEndHour),
			})
			formattedEndDay = dayTime.toMillis()
		}

		const filtered = notifications
			.filter((notification) => {
				if (notification.type.toLocaleLowerCase().includes(notificationType)) {
					return true
				}
				return false
			})
			.filter((notification) => {
				if (formattedStartDay) {
					const notificationDate = DateTime.fromISO(notification.timestamp).toMillis()
					if (notificationDate < formattedStartDay) {
						return false
					}
				}
				return true
			})
			.filter((notification) => {
				if (formattedEndDay) {
					const notificationDate = DateTime.fromISO(notification.timestamp).toMillis()
					if (notificationDate > formattedEndDay) {
						return false
					}
				}
				return true
			})
			.filter((notification) => {
				if (byText) {
					const text = byText.toLowerCase()
					if (
						!notification.message.toLowerCase().includes(text) &&
						!notification.type.toLowerCase().includes(text) &&
						!getText[notification.type.toLowerCase() as keyof typeof getText]
							.toLowerCase()
							.includes(text)
					) {
						return false
					}
				}
				return true
			})

		setState('filtredNotifications', filtered)
	}, [byText, endDay, endHour, notificationType, startDay, startHour, notifications, setState])

	return { filterNotifications }
}
