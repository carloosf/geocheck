'use client'

import { LucideCircleHelp } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { memo, useCallback, useMemo } from 'react'
import { useActivationStore } from '$/stores/activationStore'
import { MenuItem } from '../MenuItem'
import { tw as menuItemTw } from '../MenuItem/tw'

export const Help = memo(function Help() {
	const router = useRouter()
	const pathname = usePathname()
	const sideMenuOpen = useActivationStore((state) => state.sideMenuOpen)

	const handleClick = useCallback(() => router.push('/ajuda'), [router])

	const isActive = useMemo(() => pathname?.includes('ajuda'), [pathname])

	const containerClass = useMemo(
		() => `gap-2 flex flex-col ${sideMenuOpen ? 'rounded-xl pr-6' : 'rounded-full px-3'}`,
		[sideMenuOpen],
	)

	const menuItemClass = useMemo(
		() =>
			`${menuItemTw.container} ${sideMenuOpen ? 'p-1  rounded-r-lg pl-4  justify-start' : 'rounded-lg  justify-center'} ${isActive ? menuItemTw.active : menuItemTw.inactive}`,
		[sideMenuOpen, isActive],
	)

	const iconClass = useMemo(
		() => `${menuItemTw.icon} ${sideMenuOpen ? 'group-hover:ml-1' : ''}`,
		[sideMenuOpen],
	)

	const textClass = useMemo(
		() => `${menuItemTw.text} ${sideMenuOpen ? 'w-full' : 'w-0/1'}`,
		[sideMenuOpen],
	)

	return (
		<button type='button' onClick={handleClick} className={containerClass} aria-label='Ajuda'>
			<MenuItem className={menuItemClass}>
				<LucideCircleHelp className={iconClass} />
				<p className={textClass}>Ajuda</p>
			</MenuItem>
		</button>
	)
})
