import type { ReactNode } from 'react'
import { Layout } from '$/components/Layout'
import { NotificationsMenuOption } from '$/components/Notification/MenuOption'

export default function NotificationHistoricLayout({
	children,
}: Readonly<{
	children: ReactNode
}>): ReactNode {
	return (
		<div className={'w-full h-dvh flex flex-row justify-start'}>
			<Layout title='Histórico de Notificações'>{children}</Layout>
			<NotificationsMenuOption />
		</div>
	)
}
