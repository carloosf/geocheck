import { AnimatePresence, motion } from 'framer-motion'
import { LucideClock, LucideLeaf } from 'lucide-react'
import { DateTime } from 'luxon'
import { useState } from 'react'
import type { FlatRecommendation } from '$/interfaces/stores'
import { tw } from './tw'

export function AgronomicRecommendantionGridCard({
	recommendation,
}: {
	recommendation: FlatRecommendation
}) {
	const [expanded, setExpanded] = useState(false)
	const layoutId = `${recommendation.alert}-${recommendation.data}`

	const CardContent = () => (
		<>
			<div id='cardHeader' className={`${tw.cardHeader}`}>
				<div id='cardHeaderTitle' className={`${tw.cardHeaderTitle}`}>
					<LucideLeaf id='cardHeaderIcon' className={`${tw.cardHeaderIcon}`} />
					<p id='cardHeaderTitleText' className={`${tw.cardHeaderTitleText}`}>
						{recommendation.alert}
					</p>
				</div>
				<div id='cardHeaderDate' className={`${tw.cardHeaderDate}`}>
					<LucideClock className='size-4' />
					{DateTime.fromISO(recommendation.data)
						.toFormat('dd LLL yy', { locale: 'pt-br' })
						.toString()}
				</div>
			</div>
			<div id='cardBody' className={`${tw.cardBody}`}>
				<p id='cardBodyText' className={`${tw.cardBodyText}`}>
					{recommendation.recommendation}
				</p>
				<button
					type='button'
					id='cardBodyButton'
					className={`${tw.cardBodyButton}`}
					onClick={() => {
						setExpanded((prev) => !prev)
					}}
				>
					{expanded ? 'Recolher' : 'Expandir'}
				</button>
			</div>
		</>
	)

	return (
		<>
			<motion.div
				id='card'
				layoutId={layoutId}
				layout
				className={`${tw.card} ${expanded ? 'opacity-0' : ''}`}
			>
				<CardContent />
			</motion.div>
			<AnimatePresence>
				{expanded && (
					<motion.div
						id='cardMotion'
						className={`${tw.cardMotion}`}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={() => {
							setExpanded(false)
						}}
					>
						<motion.div
							layoutId={layoutId}
							className='w-9/10 max-w-2xl'
							onClick={(e) => e.stopPropagation()}
						>
							<CardContent />
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	)
}
