import { LucidePersonStanding } from 'lucide-react'
import { memo } from 'react'
import { useAuthorization } from '$/hooks/useAuthorization'
import { useActivationStore } from '$/stores/activationStore'
import { getUserLevel } from '$/utils/auth'
import { tw } from '../tw'

export const MenuUser = memo(function MenuUser() {
	const { data: userData } = useAuthorization()
	const sideMenuOpen = useActivationStore((state) => state.sideMenuOpen)
	const role = getUserLevel(userData?.resource_access?.['front-client']?.roles)

	return (
		<div
			id='menuUser'
			className={`${tw.menuUser} ${sideMenuOpen ? 'px-4 justify-start' : 'justify-center'}`}
		>
			<div className='bg-cyan-50 size-10 rounded-full flex justify-center items-end'>
				<LucidePersonStanding className='size-10 text-dark-blue-700' />
			</div>
			<div className={`${tw.menuUserInfo} ${sideMenuOpen ? 'ml-4' : 'w-0'}`}>
				<p className={`${tw.menuUserName} ${sideMenuOpen ? 'w-40' : 'w-0'}`}>
					{userData?.name ?? 'Usuário'}
				</p>
				<p className={`${tw.menuUserRole} ${sideMenuOpen ? 'w-25' : 'w-0'}`}>{role}</p>
			</div>
		</div>
	)
})
