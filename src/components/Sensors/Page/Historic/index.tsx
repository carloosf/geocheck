import { useVirtualizer } from '@tanstack/react-virtual'
import { DateTime } from 'luxon'
import { type ReactNode, useRef } from 'react'
import { useMeasurementData } from '$/hooks/useMeasurementData'
import { useSensorsStore } from '$/stores/sensorStore'
import { tw } from './tw'

export function Historic(): ReactNode {
	const HEADER_LABELS = [
		'Data e Hora',
		'Temperatura (°C)',
		'Umidade (%)',
		'pH',
		'Condutividade (us/cm)',
		'Potássio (mg/kg)',
		'Nitrogênio (mg/kg)',
		'Fósforo (mg/kg)',
	]
	const parentRef = useRef<HTMLDivElement>(null)

	const { selectedSensorId } = useSensorsStore()

	const {
		data: measurements = [],
		isPending,
		isError,
		error,
	} = useMeasurementData({ sensorId: selectedSensorId })

	const rowVirtualizer = useVirtualizer({
		count: measurements.length,
		getScrollElement: () => parentRef.current,
		estimateSize: () => 40,
		overscan: 8,
	})

	if (isPending) {
		return (
			<div id='wrapper' className={tw.wrapper}>
				<p>Loading...</p>
			</div>
		)
	}

	if (isError) {
		return (
			<div id='wrapper' className={tw.wrapper}>
				<span>Error: {error.message}</span>
			</div>
		)
	}

	return (
		<div id='wrapper' className={tw.wrapper}>
			<div id='scrollContainer' ref={parentRef} className={tw.scrollContainer}>
				<div id='tableContainer' className={tw.tableContainer}>
					<div id='headerRow' className={tw.headerRow}>
						{HEADER_LABELS.map((label, id) => (
							<div id={`headerCell-${id}`} key={label} className={tw.headerCell}>
								<p id={`headerText-${id}`} className={tw.headerText}>
									{label}
								</p>
							</div>
						))}
					</div>
					<div
						id='body'
						style={{
							height: rowVirtualizer.getTotalSize(),
							position: 'relative',
						}}
					>
						{rowVirtualizer.getVirtualItems().map((virtualRow) => {
							const measurement = measurements[virtualRow.index]
							return (
								<div
									id={`bodyRow-${virtualRow.index}`}
									key={measurement.id}
									className={tw.bodyRow}
									style={{
										transform: `translateY(${virtualRow.start}px)`,
									}}
								>
									<div className={tw.bodyCell}>
										<p className={tw.cellText}>
											{DateTime.fromISO(measurement.timestamp.toString(), {
												zone: 'America/Sao_Paulo',
											}).toFormat('yyyy-MM-dd HH:mm')}
										</p>
									</div>
									<div className={tw.bodyCell}>
										<p className={tw.cellText}>{measurement.temperature}</p>
									</div>
									<div className={tw.bodyCell}>
										<p className={tw.cellText}>{measurement.moisture}</p>
									</div>
									<div className={tw.bodyCell}>
										<p className={tw.cellText}>{measurement.ph}</p>
									</div>
									<div className={tw.bodyCell}>
										<p className={tw.cellText}>{measurement.conductivity}</p>
									</div>
									<div className={tw.bodyCell}>
										<p className={tw.cellText}>{measurement.potassium}</p>
									</div>
									<div className={tw.bodyCell}>
										<p className={tw.cellText}>{measurement.nitrogen}</p>
									</div>
									<div className={tw.bodyCell}>
										<p className={tw.cellText}>{measurement.phosphorus}</p>
									</div>
								</div>
							)
						})}
					</div>
				</div>
			</div>
		</div>
	)
}
