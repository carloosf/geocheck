'use client'

import { usePathname, useRouter } from 'next/navigation'
import { memo } from 'react'
import { Cog } from '$/components/Svg/Cog'
import { useActivationStore } from '$/stores/activationStore'
import { MenuItem } from '../MenuItem'
import { tw as menuItemTw } from '../MenuItem/tw'

export const Configurations = memo(function Configurations() {
	const router = useRouter()
	const pathname = usePathname()
	const sideMenuOpen = useActivationStore((state) => state.sideMenuOpen)

	return (
		<button
			type='button'
			onClick={() => {
				router.push('/configuracoes')
			}}
			className={`gap-2 flex flex-col ${sideMenuOpen ? 'rounded-xl pr-6' : 'rounded-full px-3'}`}
		>
			<MenuItem
				className={`${menuItemTw.container} ${sideMenuOpen ? 'p-1  rounded-r-lg pl-4  justify-start' : 'rounded-lg  justify-center'} ${pathname.includes('configuracoes') ? menuItemTw.active : menuItemTw.inactive}`}
			>
				<Cog
					className={`${menuItemTw.icon} ${sideMenuOpen ? 'group-hover:ml-1' : ''} stroke-white fill-white`}
				/>
				<p className={`${menuItemTw.text} ${sideMenuOpen ? 'w-full' : 'w-0/1'}`}>Configurações</p>
			</MenuItem>
		</button>
	)
})
