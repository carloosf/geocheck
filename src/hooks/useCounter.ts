import { useLayoutEffect, useState } from 'react'

export function useCounter(initialCouter: number | null = null, pace = 10) {
	const [count, setCount] = useState<number | null>(initialCouter)

	useLayoutEffect(() => {
		if (!count) return
		if (count <= 0) return // para quando chegar a zero

		const timer = setInterval(() => {
			setCount(Math.max(count - 5, 0)) // evita números negativos
		}, pace)

		return () => {
			clearInterval(timer) // limpa ao desmontar
		}
	}, [count, pace])

	return { count, setCount }
}
