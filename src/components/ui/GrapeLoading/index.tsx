import { LucideGrape } from 'lucide-react'

export function GrapeLoader({
	position = 'stick',
}: {
	position?: 'stick' | 'center' | 'absolute'
}) {
	return (
		<div
			className={`${position} ${position === 'stick' ? 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' : ''} z-10 rounded-full flex justify-center items-center -my-16`}
		>
			<div className=' size-28 bg-foreground-200/75 rounded-full flex justify-center items-center'>
				<LucideGrape className='size-10 animate-ping-spin' />
			</div>
		</div>
	)
}
