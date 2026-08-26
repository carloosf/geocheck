import type { ReactNode } from 'react'

export function Repeater({
	times,
	children,
}: {
	times: number
	children: (index: number) => ReactNode
}): ReactNode[] {
	const ReactNodes: ReactNode[] = []
	for (let i = 0; i < times; i++) {
		ReactNodes.push(children(i))
	}
	return ReactNodes
}
