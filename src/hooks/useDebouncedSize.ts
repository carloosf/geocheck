import { useEffect, useState } from 'react'

export function useDebouncedSize(initialSize: { width: number; height: number }) {
	const [size, setSize] = useState(initialSize)
	const [debouncedSize, setDebouncedSize] = useState({ width: 0, height: 0 })

	useEffect(() => {
		const id = setTimeout(() => setDebouncedSize({ width: size.width, height: size.height }), 40)
		return () => clearTimeout(id)
	}, [size])

	return { debouncedSize, setSize }
}
