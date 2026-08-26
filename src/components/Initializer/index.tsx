'use client'

import { useEffect } from 'react'
import { usePhenologyPhases } from '$/hooks/usePhenologyPhases'

export function Initializer() {
	const { getPhenologyPhases } = usePhenologyPhases()

	useEffect(() => {
		getPhenologyPhases()
	}, [getPhenologyPhases])

	return null
}
