import { useEffect, useRef, useState } from 'react'

export function useComponentSize() {
	const [size, setSize] = useState({ height: 0, width: 0 })

	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const element = ref.current
		if (!element) return

		const resizeObserver = new ResizeObserver((entries) => {
			for (const entry of entries) {
				const contentRect = entry.contentRect
				const newHeight = Math.round(contentRect.height)
				const newWidth = Math.round(contentRect.width)
				setSize((prev) => {
					if (prev.height !== newHeight || prev.width !== newWidth) {
						return { height: newHeight, width: newWidth }
					}
					return prev
				})
			}
		})

		resizeObserver.observe(element)

		return () => resizeObserver.disconnect()
	}, [])

	return { ref, ...size }
}
