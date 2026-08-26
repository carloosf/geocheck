import { useEffect, useId, useMemo, useState } from 'react'
import { ROI_STROKE } from '$/constants/video'
import { useProductionEstimateStore } from '$/stores/productionEstimateStore'

export function Polygon() {
	const analysisClipPathId = useId().replace(/:/g, '')
	const points = useProductionEstimateStore((s) => s.points)
	const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

	const analysisPolygonPoints = useMemo(
		() =>
			points
				.map((point) => `${(point.x * 1000).toFixed(2)},${(point.y * 1000).toFixed(2)}`)
				.join(' '),
		[points],
	)

	useEffect(() => {
		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
		const updatePreference = () => {
			setPrefersReducedMotion(mediaQuery.matches)
		}

		updatePreference()
		mediaQuery.addEventListener('change', updatePreference)
		return () => {
			mediaQuery.removeEventListener('change', updatePreference)
		}
	}, [])

	return (
		<svg
			className='absolute inset-0 h-full w-full'
			viewBox='0 0 1000 1000'
			preserveAspectRatio='none'
			aria-hidden='true'
		>
			<defs>
				<clipPath id={analysisClipPathId}>
					<polygon points={analysisPolygonPoints} />
				</clipPath>
				<linearGradient id={`${analysisClipPathId}-scan`} x1='0' y1='0' x2='0' y2='1'>
					<stop offset='0%' stopColor='#82d7d9' stopOpacity='0' />
					<stop offset='35%' stopColor='#82d7d9' stopOpacity='0.06' />
					<stop offset='50%' stopColor='#FFFFFF' stopOpacity='0.34' />
					<stop offset='65%' stopColor='#82d7d9' stopOpacity='0.12' />
					<stop offset='100%' stopColor='#82d7d9' stopOpacity='0' />
				</linearGradient>
			</defs>
			<rect x='0' y='0' width='1000' height='1000' fill='rgba(248,250,249,0.24)' />
			<g clipPath={`url(#${analysisClipPathId})`}>
				<rect x='0' y='0' width='1000' height='1000' fill='rgba(248,250,249,0.08)' />
				<polygon points={analysisPolygonPoints} fill='rgba(22,163,74,0.10)' />
				<rect
					x='0'
					y={prefersReducedMotion ? '420' : '-120'}
					width='1000'
					height='96'
					fill={`url(#${analysisClipPathId}-scan)`}
					className={prefersReducedMotion ? '' : 'analysis-scan-line'}
				/>
			</g>
			<polygon points={analysisPolygonPoints} fill='none' stroke={ROI_STROKE} strokeWidth='2.5' />
		</svg>
	)
}
