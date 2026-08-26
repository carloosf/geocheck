'use client'

import { LucideBell } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { memo } from 'react'
import { useActivationStore } from '$/stores/activationStore'
import { useNotificationsStore } from '$/stores/notificationsStore'
import { MenuItem } from '../MenuItem'
import { tw as menuItemTw } from '../MenuItem/tw'

export const NotificationHistoric = memo(function NotificationHistoric() {
	const router = useRouter()
	const pathname = usePathname()
	const sideMenuOpen = useActivationStore((state) => state.sideMenuOpen)
	const newNotifications = useNotificationsStore((state) => state.newNotifications)
	const setState = useNotificationsStore((state) => state.setState)

	return (
		<button
			type='button'
			onClick={() => {
				router.push('/historico-de-notificacoes')
				setState('newNotifications', 0)
				window.localStorage.setItem('newNotifications', '0')
			}}
			className={`gap-2 flex flex-col ${sideMenuOpen ? 'rounded-xl pr-6' : 'rounded-full px-3'}`}
		>
			<MenuItem
				className={`${menuItemTw.container} ${sideMenuOpen ? 'p-1  rounded-r-lg pl-4  justify-start' : 'rounded-lg  justify-center'} ${pathname.includes('historico-de-notificacoes') ? menuItemTw.active : menuItemTw.inactive}`}
			>
				<div className='relative'>
					<LucideBell className={`${menuItemTw.icon} ${sideMenuOpen ? 'group-hover:ml-1' : ''}`} />
					{newNotifications ? (
						<div className='absolute -top-3 right-0 bg-red-500 rounded-full text-2xs size-4 flex justify-center items-center font-extrabold text-white p-0.5 translate-1/4 cursor-pointer pointer-events-none'>
							{newNotifications}
						</div>
					) : null}
				</div>
				<p className={`${menuItemTw.text} ${sideMenuOpen ? 'w-full' : 'w-0/1'}`}>Notificações</p>
			</MenuItem>
		</button>
	)
})
