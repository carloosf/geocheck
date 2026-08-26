import { create } from 'zustand'
import type { NotificationsFilterStore } from '$/interfaces/stores'

export const useNotificationsFilterStore = create<NotificationsFilterStore>((set) => ({
	byText: '',
	notificationType: '',
	startDay: '',
	startHour: '',
	endDay: '',
	endHour: '',
	setState: (key, value) => set(() => ({ [key]: value })),
	resetState: () =>
		set(() => ({
			byText: '',
			notificationType: '',
			startDay: '',
			startHour: '',
			endDay: '',
			endHour: '',
		})),
}))
