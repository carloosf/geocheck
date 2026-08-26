'use client'

import { LucideLogOut } from 'lucide-react'
import { memo } from 'react'
import { useActivationStore } from '$/stores/activationStore'
import { tw as menuItemTw } from '../MenuItem/tw'
import { tw } from '../tw'

export const Exit = memo(function Exit() {
	const sideMenuOpen = useActivationStore((state) => state.sideMenuOpen)

	const handleLogout = async () => {
		window.location.href = '/api/auth/logout'
	}

	return (
		<button
			type='button'
			id='containerLogout'
			className={`${tw.containerLogout} ${sideMenuOpen ? 'px-3' : 'px-5'}`}
			onClick={handleLogout}
			onKeyUp={(e) => {
				if (e.key === 'Enter') {
					handleLogout()
				}
			}}
		>
			<LucideLogOut className={`${menuItemTw.icon} ${sideMenuOpen ? 'group-hover:ml-1' : ''}`} />
			<p className={`${menuItemTw.text} ${sideMenuOpen ? 'w-full' : 'w-0/1'}`}>Sair</p>
		</button>
	)
})
