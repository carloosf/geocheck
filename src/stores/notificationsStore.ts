import { create } from 'zustand'
import type { NotificationsStore } from '$/interfaces/stores'

export const useNotificationsStore = create<NotificationsStore>((set) => ({
	notifications: [],
	filtredNotifications: [],
	lastNotifications: [],
	newNotifications: 0,
	totalNotifications: 0,
	offset: 0,
	limit: 10,
	setState: (key, value) => set(() => ({ [key]: value })),
}))
