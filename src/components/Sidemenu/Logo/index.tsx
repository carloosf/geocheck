'use client'

import { LucideChevronLeft, LucideChevronRight } from 'lucide-react'
import Image from 'next/image'
import { memo, useCallback, useTransition } from 'react'
import FullLogoSVG from '$/assets/images/full_logo.svg'
import { useActivationStore } from '$/stores/activationStore'
import { tw } from '../tw'

export const Logo = memo(function Logo() {
	const [isPending, startTransition] = useTransition()
	const sideMenuOpen = useActivationStore((state) => state.sideMenuOpen)
	const setState = useActivationStore((state) => state.setState)
	const closeSubMenu = useActivationStore((state) => state.closeSubMenu)

	const handleToggle = useCallback(() => {
		startTransition(() => {
			setState('sideMenuOpen', !sideMenuOpen)
			if (sideMenuOpen) {
				closeSubMenu()
			}
		})
	}, [setState, sideMenuOpen, closeSubMenu])

	return (
		<div className={`${tw.menuHeader} ${sideMenuOpen ? 'p-4' : 'pr-2 py-4 flex justify-center'}`}>
			<div
				className={`overflow-hidden transition-all duration-700 ease-in-out ${sideMenuOpen ? 'w-45' : 'w-8.5'}`}
			>
				<Image
					src={FullLogoSVG}
					width={sideMenuOpen ? 180 : 100}
					height={sideMenuOpen ? 50 : 28}
					alt='Agro AI'
					className='max-w-none transition-all duration-700 ease-in-out'
				/>
			</div>
			<button
				type='button'
				className='absolute z-100 outline-none flex justify-center items-center top-1/2 right-0 translate-x-1/2 -translate-y-1/2 bg-cyan-400 hover:shadow-[0_2px_8px_rgba(54,183,186,0.7)] size-6 rounded-full cursor-pointer'
				aria-busy={isPending}
				onClick={handleToggle}
			>
				{sideMenuOpen ? <LucideChevronLeft /> : <LucideChevronRight />}
			</button>
		</div>
	)
})
