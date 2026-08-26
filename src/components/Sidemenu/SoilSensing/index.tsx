'use client'

import { LucideKeyboard, LucideNotebookPen, LucideRadar, LucideRadio } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { memo, useEffect, useRef } from 'react'
import { useActivationStore } from '$/stores/activationStore'
import { MenuItem } from '../MenuItem'
import { SubMenuItem } from '../MenuItem/SubMenuItem'
import { tw as subMenuItemTw } from '../MenuItem/SubMenuItem/tw'
import { tw as menuItemTw } from '../MenuItem/tw'

export const SoilSensing = memo(function SoilSensing() {
	const router = useRouter()
	const pathname = usePathname()
	const containerRef = useRef<HTMLButtonElement>(null)
	const sideMenuOpen = useActivationStore((state) => state.sideMenuOpen)
	const soilSensingSubMenuOpen = useActivationStore((state) => state.soilSensingSubMenuOpen)
	const setState = useActivationStore((state) => state.setState)
	const closeSubMenu = useActivationStore((state) => state.closeSubMenu)

	useEffect(() => {
		if (!pathname.includes('/sensoriamento-de-solo')) {
			setState('soilSensingSubMenuOpen', false)
		}
	}, [pathname, setState])

	useEffect(() => {
		const clickOut = (e: PointerEvent) => {
			const notIn = !containerRef.current?.contains(e.target as Node)
			if (notIn) {
				setState('soilSensingSubMenuOpen', false)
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
					setState('soilSensingSubMenuOpen', true)
					closeSubMenu('soilSensingSubMenuOpen')
				}}
				className={`${menuItemTw.container} ${sideMenuOpen ? 'p-1  rounded-r-lg pl-4  justify-start' : 'rounded-lg  justify-center'} ${pathname.includes('sensoriamento-de-solo') ? menuItemTw.active : menuItemTw.inactive}`}
			>
				<LucideRadio className={`${menuItemTw.icon} ${sideMenuOpen ? 'group-hover:ml-1' : ''}`} />
				<p className={`${menuItemTw.text} ${sideMenuOpen ? 'w-full' : 'w-0/1'}`}>
					Sensoriamento de solo
				</p>
			</MenuItem>
			{soilSensingSubMenuOpen && (
				<div
					className={`${sideMenuOpen ? '' : subMenuItemTw.balloon}`}
					style={{ contain: 'layout' }}
				>
					<SubMenuItem
						onClick={() => {
							router.push('/sensoriamento-de-solo/mapa-de-calor')
							if (!sideMenuOpen) setState('soilSensingSubMenuOpen', false)
						}}
						className={`${subMenuItemTw.container} ${sideMenuOpen ? 'ml-5 pl-6 px-3 py-1 w-92/100' : 'px-2'} ${pathname.includes('mapa-de-calor') ? subMenuItemTw.active : subMenuItemTw.inactive}`}
					>
						<LucideKeyboard
							className={`${menuItemTw.icon} ${sideMenuOpen ? 'group-hover:ml-1' : ''}`}
						/>
						<p className={`${menuItemTw.text}`}>Mapa de calor</p>
					</SubMenuItem>
					<SubMenuItem
						onClick={() => {
							router.push('/sensoriamento-de-solo/sensores')
							if (!sideMenuOpen) setState('soilSensingSubMenuOpen', false)
						}}
						className={`${subMenuItemTw.container} ${sideMenuOpen ? 'ml-5 pl-6 px-3 py-1 w-92/100' : 'px-2'} ${pathname.includes('sensores') ? subMenuItemTw.active : subMenuItemTw.inactive}`}
					>
						<LucideRadar
							className={`${menuItemTw.icon} ${sideMenuOpen ? 'group-hover:ml-1' : ''}`}
						/>
						<p className={`${menuItemTw.text}`}>Sensores</p>
					</SubMenuItem>
					<SubMenuItem
						onClick={() => {
							router.push('/sensoriamento-de-solo/analise-de-solo')
							if (!sideMenuOpen) setState('soilSensingSubMenuOpen', false)
						}}
						className={`${subMenuItemTw.container} ${sideMenuOpen ? 'ml-5 pl-6 px-3 py-1 w-92/100' : 'px-2'} ${pathname.includes('analise-de-solo') ? subMenuItemTw.active : subMenuItemTw.inactive}`}
					>
						<LucideNotebookPen
							className={`${menuItemTw.icon} ${sideMenuOpen ? 'group-hover:ml-1' : ''}`}
						/>
						<p className={`${menuItemTw.text}`}>Análise de solo</p>
					</SubMenuItem>
				</div>
			)}
		</button>
	)
})
