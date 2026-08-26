import { debounce } from 'lodash'
import { useEffect, useMemo } from 'react'

export function useDebounce<T extends (...args: never) => unknown>(callback: T, delay: number) {
	const debouncedFunction = useMemo(() => debounce<T>(callback, delay), [delay, callback])

	useEffect(() => {
		return () => {
			debouncedFunction.cancel()
		}
	}, [debouncedFunction])

	return debouncedFunction
}
