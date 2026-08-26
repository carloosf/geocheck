'use client'

import { LucideEarth, LucideGauge, LucideLandPlot, LucideTowerControl } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { useActivationStore } from '$/stores/activationStore'
import { MenuItem } from '../MenuItem'
import { SubMenuItem } from '../MenuItem/SubMenuItem'
import { tw as subMenuItemTw } from '../MenuItem/SubMenuItem/tw'
import { tw as menuItemTw } from '../MenuItem/tw'

export function MeteorologicStation() {
	const router = useRouter()
	const pathname = usePathname()
	const containerRef = useRef<HTMLButtonElement>(null)
	const { sideMenuOpen, meteorologicStationSubMenuOpen, setState, closeSubMenu } =
		useActivationStore()

	useEffect(() => {
		if (!pathname.includes('/estacao-meteorologica')) {
			setState('meteorologicStationSubMenuOpen', false)
		}
	}, [pathname, setState])

	useEffect(() => {
		const clickOut = (e: PointerEvent) => {
			const notIn = !containerRef.current?.contains(e.target as Node)
			if (notIn) {
				setState('meteorologicStationSubMenuOpen', false)
			}
		}
		window.addEventListener('click', clickOut)

		return () => {
			window.removeEventListener('click', clickOut)
		}
	}, [setState])

	return (
		<button
			type='button'
			ref={containerRef}
			className={`gap-2 flex flex-col ${sideMenuOpen ? 'rounded-xl pr-6' : 'rounded-full px-3'}`}
		>
			<MenuItem
				onClick={() => {
					setState('meteorologicStationSubMenuOpen', !meteorologicStationSubMenuOpen)
					closeSubMenu('meteorologicStationSubMenuOpen')
				}}
				className={`${menuItemTw.container} ${sideMenuOpen ? 'p-1  rounded-r-lg pl-4  justify-start' : 'rounded-lg  justify-center'} ${pathname.includes('estacao-meteorologica') ? menuItemTw.active : menuItemTw.inactive}`}
			>
				<LucideTowerControl
					className={`${menuItemTw.icon} ${sideMenuOpen ? 'group-hover:ml-1' : ''}`}
				/>
				<p className={`${menuItemTw.text} ${sideMenuOpen ? 'w-full' : 'w-0/1'}`}>
					Estação meteorológica
				</p>
			</MenuItem>
			{meteorologicStationSubMenuOpen && (
				<div className={`${sideMenuOpen ? '' : subMenuItemTw.balloon}`}>
					<SubMenuItem
						onClick={() => {
							router.push('/estacao-meteorologica/macroclima')
							if (!sideMenuOpen) setState('meteorologicStationSubMenuOpen', false)
						}}
						className={`${subMenuItemTw.container} ${sideMenuOpen ? 'ml-5 pl-6 pr-3 py-1 w-92/100' : 'px-2'} ${pathname.includes('macroclima') ? subMenuItemTw.active : subMenuItemTw.inactive}`}
					>
						<LucideEarth
							className={`${menuItemTw.icon} ${sideMenuOpen ? 'group-hover:ml-1' : ''}`}
						/>
						<p className={`${menuItemTw.text}`}>Macroclima</p>
					</SubMenuItem>
					<SubMenuItem
						onClick={() => {
							router.push('/estacao-meteorologica/microclima')
							if (!sideMenuOpen) setState('meteorologicStationSubMenuOpen', false)
						}}
						className={`${subMenuItemTw.container} ${sideMenuOpen ? 'ml-5 pl-6 pr-3 py-1 w-92/100' : 'px-2'} ${pathname.includes('microclima') ? subMenuItemTw.active : subMenuItemTw.inactive}`}
					>
						<LucideLandPlot
							className={`${menuItemTw.icon} ${sideMenuOpen ? 'group-hover:ml-1' : ''}`}
						/>
						<p className={`${menuItemTw.text}`}>Microclima</p>
					</SubMenuItem>
					<SubMenuItem
						onClick={() => {
							router.push('/estacao-meteorologica/acumulo-termico')
							if (!sideMenuOpen) setState('meteorologicStationSubMenuOpen', false)
						}}
						className={`${subMenuItemTw.container} ${sideMenuOpen ? 'ml-5 pl-6 pr-3 py-1 w-92/100' : 'px-2'} ${pathname.includes('acumulo-termico') ? subMenuItemTw.active : subMenuItemTw.inactive}`}
					>
						<LucideGauge
							className={`${menuItemTw.icon} ${sideMenuOpen ? 'group-hover:ml-1' : ''}`}
						/>
						<p className={`${menuItemTw.text}`}>Acúmulo térmico</p>
					</SubMenuItem>
				</div>
			)}
		</button>
	)
}
