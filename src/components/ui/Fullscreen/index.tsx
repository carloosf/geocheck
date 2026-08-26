import { LucideFullscreen } from 'lucide-react'
import type { ReactNode } from 'react'
import { useComponentSize } from '$/hooks/useComponentSize'

export function Fullscreen({ children, title = '' }: { children: ReactNode; title?: string }) {
	const { ref } = useComponentSize()

	const enableFullScreen = async () => {
		if (document.fullscreenElement !== ref.current) {
			await ref.current?.requestFullscreen()
			return
		}

		await document.exitFullscreen()
	}

	return (
		<div
			id={`#fullscreen${title ? '-' : ''}${title}`}
			className='relative bg-white flex flex-1 justify-center items-center size-full min-w-0 min-h-0'
			ref={ref}
		>
			<button
				type='button'
				className={
					'absolute  cursor-pointer top-1 left-0 outline z-99 p-1 rounded-md bg-white hover:bg-cyan-300/60'
				}
				onClick={enableFullScreen}
			>
				<LucideFullscreen className='size-5' />
			</button>
			{children}
		</div>
	)
}
