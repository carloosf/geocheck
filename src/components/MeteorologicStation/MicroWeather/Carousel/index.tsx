import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { microclimateMetadata } from '$/constants/echarts'
import { useMicroclimateData } from '$/hooks/useMicroclimateData'
import { firstLastMicroclimate, getIconList } from '$/utils/carousel'
import { CarouselItem } from './Item'
import { tw } from './tw'

type CarouselProps = {
	autoPlay?: boolean
	autoPlayInterval?: number
}

const iconList = getIconList()

export function Carousel({ autoPlay = true, autoPlayInterval = 3000 }: Readonly<CarouselProps>) {
	const containerRef = useRef<HTMLDivElement | null>(null)
	const trackRef = useRef<HTMLDivElement | null>(null)
	const [itemWidth, setItemWidth] = useState(0)
	const [visibleCount, setVisibleCount] = useState(1)
	const [currentIndex, setCurrentIndex] = useState(visibleCount)
	const [isTransitioning, setIsTransitioning] = useState(true)
	const { data: measurementsMicroclimate = [] } = useMicroclimateData()
	const { firstItem, lastItem } = firstLastMicroclimate(measurementsMicroclimate)
	const isDraggingRef = useRef(false)
	const startXRef = useRef(0)
	const currentTranslateRef = useRef(0)
	const startTranslateRef = useRef(0)
	const startTimeRef = useRef(0)
	const indexRef = useRef(currentIndex)
	const isHoveredRef = useRef(false)
	const total = lastItem.length

	const extendedItems = useMemo(() => {
		if (!total) return []
		const startClones = lastItem
		const endClones = lastItem
		return [...startClones, ...lastItem, ...endClones]
	}, [lastItem, total])

	const next = useCallback(() => {
		setCurrentIndex((prev) => prev + 1)
	}, [])

	const prev = useCallback(() => {
		setCurrentIndex((prev) => prev - 1)
	}, [])

	const handleTransitionEnd = useCallback(() => {
		if (!total) return
		if (currentIndex >= total + visibleCount) {
			setIsTransitioning(false)
			requestAnimationFrame(() => {
				setCurrentIndex(visibleCount)

				requestAnimationFrame(() => {
					setIsTransitioning(true)
				})
			})
		}

		if (currentIndex <= visibleCount - 1) {
			setIsTransitioning(false)
			setCurrentIndex(total + visibleCount - 1)
		}
	}, [currentIndex, total, visibleCount])

	const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
		if (!trackRef.current) return

		isDraggingRef.current = true
		startXRef.current = event.clientX
		startTimeRef.current = performance.now()

		startTranslateRef.current = currentIndex * itemWidth
		setIsTransitioning(false)

		trackRef.current.setPointerCapture(event.pointerId)
	}

	const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
		if (!isDraggingRef.current || !trackRef.current) return

		const delta = event.clientX - startXRef.current
		const newTranslate = startTranslateRef.current - delta

		currentTranslateRef.current = newTranslate

		trackRef.current.style.transform = `translateX(-${newTranslate}px)`
	}

	const handlePointerUp = () => {
		if (!isDraggingRef.current) return

		isDraggingRef.current = false

		const delta = currentTranslateRef.current - startTranslateRef.current
		const elapsed = performance.now() - startTimeRef.current

		const velocity = delta / elapsed

		const momentum = velocity * 200
		const projected = currentTranslateRef.current + momentum
		const projectedIndex = Math.round(projected / itemWidth)

		setIsTransitioning(true)
		setCurrentIndex(projectedIndex)
	}

	useEffect(() => {
		if (!isTransitioning) {
			requestAnimationFrame(() => {
				setIsTransitioning(true)
			})
		}
	}, [isTransitioning])

	useEffect(() => {
		if (!containerRef.current) return

		const observer = new ResizeObserver(() => {
			const firstChild = trackRef.current?.children[0] as HTMLElement | undefined

			if (!(firstChild instanceof HTMLElement)) return

			const computed = window.getComputedStyle(trackRef.current as Element)
			const gap = Number.parseFloat(computed.columnGap || computed.gap || '0')
			const itemFullWidth = firstChild.offsetWidth + gap
			const containerWidth = containerRef.current?.offsetWidth
			setItemWidth(itemFullWidth)
			const count = Math.floor((containerWidth ?? 0) / itemFullWidth)
			setVisibleCount(Math.max(1, count))
		})

		observer.observe(containerRef.current)

		return () => observer.disconnect()
	}, [])

	useEffect(() => {
		if (!autoPlay) return

		const interval = setInterval(() => {
			if (!isHoveredRef.current) {
				setCurrentIndex((prev) => prev + 1)
			}
		}, autoPlayInterval)

		return () => clearInterval(interval)
	}, [autoPlay, autoPlayInterval])

	useEffect(() => {
		indexRef.current = currentIndex
	}, [currentIndex])

	return (
		<section
			aria-label='Microclimate carousel'
			className={tw.section}
			onMouseEnter={() => {
				isHoveredRef.current = true
			}}
			onMouseLeave={() => {
				isHoveredRef.current = false
			}}
		>
			<button type='button' onClick={prev} className={tw.button}>
				◀
			</button>
			<div
				ref={containerRef}
				className={tw.container}
				onPointerDown={handlePointerDown}
				onPointerMove={handlePointerMove}
				onPointerUp={handlePointerUp}
				onPointerCancel={handlePointerUp}
			>
				<div
					ref={trackRef}
					onTransitionEnd={handleTransitionEnd}
					className={tw.track}
					style={{
						transform: `translateX(-${currentIndex * itemWidth}px)`,
						transition: isTransitioning ? 'transform 1500ms ease' : 'none',
					}}
				>
					{lastItem.length
						? extendedItems.map((item, id) => (
								<CarouselItem
									Icon={iconList[item.title as keyof typeof iconList]}
									color={
										microclimateMetadata[item.title as keyof typeof microclimateMetadata].color
									}
									title={
										microclimateMetadata[item.title as keyof typeof microclimateMetadata].title
									}
									value={Number(Number(item.value).toFixed(2))}
									variation={Number(
										Number(
											(item.value -
												Number(firstItem.find((entry) => entry.title === item.title)?.value)) /
												100,
										).toFixed(2),
									)}
									key={`${microclimateMetadata[item.title as keyof typeof microclimateMetadata].title}_${id}`}
									unit={microclimateMetadata[item.title as keyof typeof microclimateMetadata].unit}
								/>
							))
						: null}
				</div>
			</div>

			<button type='button' onClick={next} className={tw.button}>
				▶
			</button>
		</section>
	)
}
