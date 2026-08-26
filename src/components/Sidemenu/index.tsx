'use client'

import { useEffect } from 'react'
import { useReconnectingWebSocket } from '$/hooks/useReconnectingWebSocket'
import { useActivationStore } from '$/stores/activationStore'
import { useNotificationsStore } from '$/stores/notificationsStore'
import { AgronomicRecommendations } from './AgronomicRecommendations'
import { Configurations } from './Configurations'
import { Exit } from './Exit'
import { Help } from './Help'
import { Logo } from './Logo'
import { MenuUser } from './MenuUser'
import { MeteorologicStation } from './MeteorologicStation'
import { NotificationHistoric } from './NotificationHistoric'
import { ProductionEstimate } from './ProductionEstimate'
import { SoilSensing } from './SoilSensing'
import { tw } from './tw'

export function SideMenu({ socketURL }: { socketURL: string | undefined }) {
	const sideMenuOpen = useActivationStore((state) => state.sideMenuOpen)
	const setStateNotification = useNotificationsStore((state) => state.setState)
	const { message } = useReconnectingWebSocket(socketURL ?? '', {
		reconnectInterval: 3000,
		maxReconnectInterval: 60000,
		reconnectDecay: 1.5,
	})

	useEffect(() => {
		if (message?.data) {
			const newNotifications = window.localStorage.getItem('newNotifications')
			window.localStorage.setItem(
				'newNotifications',
				newNotifications ? (Number(newNotifications) + 1).toString() : '1',
			)
			setStateNotification('newNotifications', newNotifications ? Number(newNotifications) + 1 : 1)
		}
	}, [setStateNotification, message])

	useEffect(() => {
		const getNewNotifications = () => {
			const newNotifications = window.localStorage.getItem('newNotifications')
			if (newNotifications) {
				setStateNotification('newNotifications', Number(newNotifications))
				return
			}
			setStateNotification('newNotifications', 0)
		}

		getNewNotifications()
	}, [setStateNotification])

	return (
		<div
			id='container'
			className={`${tw.container} ${sideMenuOpen ? 'min-w-70' : 'min-w-16 w-16'}`}
		>
			<Logo />
			<MenuUser />
			<div id='menuBody' className={`${tw.menuBody}`}>
				<div id='menuSection-1' className={tw.menuSection}>
					{sideMenuOpen && (
						<p id='sectionText-1' className={tw.sectionText}>
							Menu Principal
						</p>
					)}
					<SoilSensing />
					<MeteorologicStation />
					<ProductionEstimate />
					<AgronomicRecommendations />
					<NotificationHistoric />
				</div>
				<div id='menuSection-2' className={tw.menuSection}>
					{sideMenuOpen && (
						<p id='sectionText-2' className={tw.sectionText}>
							Sistema
						</p>
					)}
					<Configurations />
					<Help />
				</div>
			</div>
			<div id='menuFooter' className={tw.menuFooter}>
				<Exit />
			</div>
		</div>
	)
}
