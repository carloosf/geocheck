import {
	LucideDroplet,
	LucideGlobe2,
	LucideLocate,
	LucideMoon,
	LucideSun,
	LucideThermometerSun,
	LucideWind,
} from 'lucide-react'
import { DateTime } from 'luxon'
import Link from 'next/link'
import { ButtonAction } from '$/components/ui/Button/Action'
import { useActivationStore } from '$/stores/activationStore'
import { GrapeLoader } from '../../ui/GrapeLoading'
import { tw } from './tw'

function TemperatureBlock() {
	return (
		<div id='baseContainer' className={`${tw.basePadding1} ${tw.baseContainer} animate-pulse`}>
			<p className='text-lg'>Temperatura atual</p>
			<div id='baseContent' className={`${tw.baseContent} animate-pulse`}>
				<div className='flex items-start'>
					<LucideThermometerSun />
				</div>
				<div id='baseColumn' className={tw.baseColumn}>
					<p className='text-2xl leading-7 animate-pulse'>--°C</p>
					<p className='animate-pulse'>Min: --°C / Max: --°C</p>
				</div>
			</div>
		</div>
	)
}

function HumidityBlock() {
	return (
		<div id='baseContainer' className={`${tw.basePadding1} ${tw.baseContainer} animate-pulse`}>
			<p className='text-lg'>Umidade relativa do ar</p>
			<div id='baseContent' className={`${tw.baseContent} animate-pulse`}>
				<div className='flex items-start'>
					<LucideDroplet />
				</div>
				<p className='text-2xl animate-pulse'>--%</p>
			</div>
		</div>
	)
}

function CoordinateBlock() {
	const { setState } = useActivationStore()

	return (
		<div
			id='baseContainer'
			className={`relative ${tw.basePadding1} ${tw.baseContainer} animate-pulse`}
		>
			<p className='text-lg'>Coordenadas</p>
			<div id='baseContent' className={`${tw.baseContent} animate-pulse`}>
				<div className='flex items-start'>
					<LucideLocate />
				</div>
				<div id='baseColumn' className={`${tw.baseColumn} animate-pulse`}>
					<p>Lat: --</p>
					<p>Lon: --</p>
				</div>
			</div>
			<ButtonAction
				onClick={() => setState('mapPickerOpen', true)}
				className={{
					container:
						'absolute top-3 right-3 border border-cyan-400 p-1 rounded-full cursor-pointer',
				}}
			>
				<LucideGlobe2 />
			</ButtonAction>
		</div>
	)
}

function SunBlock() {
	return (
		<div id='baseContainer' className={`${tw.basePadding2} ${tw.baseContainer} animate-pulse`}>
			<p className='text-lg'>Nascer e pôr do sol</p>
			<div className='w-full flex flex-row animate-pulse'>
				<div id='baseContent' className={`w-full ${tw.baseContent} animate-pulse`}>
					<div className='flex items-start'>
						<LucideSun />
					</div>
					<p className='text-2xl animate-pulse'>--</p>
				</div>
				<div id='baseContent' className={`w-full ${tw.baseContent} animate-pulse`}>
					<div className='flex items-start'>
						<LucideMoon />
					</div>
					<p className='text-2xl animate-pulse'>--</p>
				</div>
			</div>
		</div>
	)
}

function WindBlock() {
	return (
		<div id='baseContainer' className={`${tw.basePadding2} ${tw.baseContainer} animate-pulse`}>
			<p className='text-lg'>Velocidade do vento</p>
			<div id='baseContent' className={`${tw.baseContent} animate-pulse`}>
				<div className='flex items-start'>
					<LucideWind />
				</div>
				<p className='text-2xl animate-pulse'>-- km/h</p>
			</div>
		</div>
	)
}

function SolarRadiation() {
	return (
		<div id='baseContainer' className={`${tw.basePadding2} ${tw.baseContainer} animate-pulse`}>
			<p className='text-lg'>Radiação solar</p>
			<div id='baseContent' className={`${tw.baseContent} animate-pulse`}>
				<div className='flex items-start'>
					<LucideSun />
				</div>
				<p className='text-2xl animate-pulse'>-- MJ/m²</p>
			</div>
		</div>
	)
}

function RainForecastBlock() {
	const now = DateTime.now()

	return (
		<div id='baseContainer' className={`${tw.basePadding2} ${tw.baseContainer} animate-pulse`}>
			<div className='flex flex-col'>
				<p className='text-lg'>Previsão de chuva</p>
				<p className='text-foreground-600'>Previsão de chuva por volta das {now.hour}:00</p>
			</div>
			<div id='cardRow' className={tw.cardRow}>
				{[0, 1, 2, 3, 4, 5].map((element, i) => {
					return (
						<div id='card' key={element} className={`${tw.card} animate-pulse`}>
							<p className='text-xl animate-pulse'>
								{i === 0 ? 'Agora' : `${DateTime.now().hour + i}:00`}
							</p>
							<div className='flex items-start'>
								<LucideSun />
							</div>
							<p className='text-xl animate-pulse'>--°C</p>
						</div>
					)
				})}
			</div>
		</div>
	)
}

function DaysForecastBlock() {
	return (
		<div id='baseContainer' className={`w-full ${tw.baseContainer} gap-4 animate-pulse`}>
			<div className='flex flex-col'>
				<p className='text-lg'>Previsão para a semana</p>
			</div>
			<div id='baseColumn' className={`w-full ${tw.baseColumn} animate-shimmer`}>
				{[0, 1, 2, 3, 4, 5].map((element, i) => {
					return (
						<div id='row' key={element} className={tw.row}>
							<p
								id='dayText'
								className={`${tw.dayText} animate-pulse`}
							>{`${DateTime.now().plus({ days: i }).daysInMonth}/${DateTime.now().plus({ days: i }).month + 1}`}</p>
							<div className='flex items-start'>
								<LucideSun />
							</div>
							<p id='temperatureText' className={`${tw.temperatureText} animate-pulse`}>
								--°C
							</p>
							<div className='grow h-2 rounded-full bg-linear-to-r from-40% to-50% from-foreground-200 to-foreground-400 animate-shimmer' />
							<p id='temperatureText' className={`${tw.temperatureText}`}>
								--°C
							</p>
						</div>
					)
				})}
			</div>
		</div>
	)
}

export function PageSkeleton() {
	return (
		<div className='relative bg-white outline-none size-full p-6 flex flex-col items-center gap-2.5'>
			<GrapeLoader />
			<div className='w-full flex flex-col xl:flex-row gap-2.5'>
				<div className='w-full xl:w-64 flex flex-col lg:flex-row xl:flex-col gap-2.5'>
					<TemperatureBlock />
					<HumidityBlock />
					<CoordinateBlock />
				</div>
				<div className='grow flex flex-col gap-2.5'>
					<div className='w-full flex flex-col lg:flex-row justify-between gap-2.5'>
						<SunBlock />
						<WindBlock />
						<SolarRadiation />
					</div>
					<RainForecastBlock />
				</div>
			</div>
			<div className='w-full px-5 py-2.5 flex flex-col bg-foreground-100 rounded-2xl'>
				<DaysForecastBlock />
			</div>
			<p className='text-foreground-600 font-semibold'>
				Dados meteorológicos fornecidos por{' '}
				<Link
					href={'https://open-meteo.com'}
					className='underline'
					target='_blank'
					rel='noopener noreferrer'
				>
					OpenMeteo
				</Link>
			</p>
		</div>
	)
}
