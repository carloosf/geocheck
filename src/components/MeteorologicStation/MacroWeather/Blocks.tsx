import {
	LucideDroplet,
	LucideGlobe2,
	LucideLocate,
	LucideSun,
	LucideSunrise,
	LucideSunset,
	LucideThermometerSun,
	LucideWind,
} from 'lucide-react'
import { DateTime } from 'luxon'
import { ButtonAction } from '$/components/ui/Button/Action'
import { useActivationStore } from '$/stores/activationStore'
import { getWeatherIcone } from '$/utils/getWeatherIcon'
import { tw } from './tw'

export function TemperatureBlock({
	temperature_2m,
	temperature_2m_min,
	temperature_2m_max,
}: Readonly<{
	temperature_2m: number | undefined
	temperature_2m_min: number | undefined
	temperature_2m_max: number | undefined
}>) {
	return (
		<div id='baseContainer' className={`${tw.basePadding1} ${tw.baseContainer}`}>
			<p className='text-lg'>Temperatura atual</p>
			<div id='baseContent' className={tw.baseContent}>
				<div className='flex items-start'>
					<LucideThermometerSun />
				</div>
				<div id='baseColumn' className={tw.baseColumn}>
					<p className='text-2xl leading-7'>{temperature_2m?.toFixed(0)}°C</p>
					<p>
						Min: {temperature_2m_min?.toFixed(0)}°C / Max: {temperature_2m_max?.toFixed(0)}°C
					</p>
				</div>
			</div>
		</div>
	)
}

export function HumidityBlock({
	relative_humidity_2m,
}: Readonly<{ relative_humidity_2m: number | undefined }>) {
	return (
		<div id='baseContainer' className={`${tw.basePadding1} ${tw.baseContainer}`}>
			<p className='text-lg'>Umidade relativa do ar</p>
			<div id='baseContent' className={tw.baseContent}>
				<div className='flex items-start'>
					<LucideDroplet />
				</div>
				<p className='text-2xl'>{relative_humidity_2m?.toFixed(0)}%</p>
			</div>
		</div>
	)
}

export function CoordinateBlock({
	latitude,
	longitude,
}: Readonly<{ latitude: number | undefined; longitude: number | undefined }>) {
	const { setState } = useActivationStore()

	return (
		<div id='baseContainer' className={`relative ${tw.basePadding1} ${tw.baseContainer}`}>
			<p className='text-lg'>Coordenadas</p>
			<div id='baseContent' className={tw.baseContent}>
				<div className='flex items-start'>
					<LucideLocate />
				</div>
				<div id='baseColumn' className={tw.baseColumn}>
					<p>Lat: {latitude?.toLocaleString('pt-Br')}</p>
					<p>Lon: {longitude?.toLocaleString('pt-Br')}</p>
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

export function SunBlock({
	sunrise,
	sunset,
}: Readonly<{ sunrise: Date | undefined; sunset: Date | undefined }>) {
	return (
		<div id='baseContainer' className={`${tw.basePadding2} ${tw.baseContainer}`}>
			<p className='text-lg'>Nascer e pôr do sol</p>
			<div className='w-full flex flex-col sm:flex-row gap-4'>
				<div id='baseContent' className={`w-full ${tw.baseContent}`}>
					<div className='flex items-center '>
						<LucideSunrise />
					</div>
					<p className='text-2xl'>
						{(() => {
							const date = sunrise
							return `${date?.getUTCHours()}:${date?.getUTCMinutes().toString().padStart(2, '0')}`
						})()}
					</p>
				</div>
				<div id='baseContent' className={`w-full ${tw.baseContent}`}>
					<div className='flex items-center'>
						<LucideSunset />
					</div>
					<p className='text-2xl'>
						{(() => {
							const date = sunset
							return `${date?.getUTCHours()}:${date?.getUTCMinutes().toString().padStart(2, '0')}`
						})()}
					</p>
				</div>
			</div>
		</div>
	)
}

export function WindBlock({ wind_speed_10m }: Readonly<{ wind_speed_10m: number | undefined }>) {
	return (
		<div id='baseContainer' className={`${tw.basePadding2} ${tw.baseContainer}`}>
			<p className='text-lg'>Velocidade do vento</p>
			<div id='baseContent' className={`${tw.baseContent}`}>
				<div className='flex items-center'>
					<LucideWind />
				</div>
				<p className='text-2xl'>{wind_speed_10m?.toFixed(2).replace('.', ',')} km/h</p>
			</div>
		</div>
	)
}

export function SolarRadiation({
	shortwave_radiation_sum,
}: Readonly<{ shortwave_radiation_sum: number | undefined }>) {
	return (
		<div id='baseContainer' className={`${tw.basePadding2} ${tw.baseContainer}`}>
			<p className='text-lg'>Radiação solar</p>
			<div id='baseContent' className={`${tw.baseContent}`}>
				<div className='flex items-center'>
					<LucideSun />
				</div>
				<p className='text-2xl'>{shortwave_radiation_sum?.toFixed(2).replace('.', ',')} MJ/m²</p>
			</div>
		</div>
	)
}

export function RainForecastBlock({
	times = [],
	precipitation_probability,
	wind_speed_10m,
	is_day,
	cloud_cover,
	temperature_2m,
}: Readonly<{
	times: Date[]
	precipitation_probability: number[]
	wind_speed_10m: number[]
	is_day: number[]
	cloud_cover: number[]
	temperature_2m: number[]
}>) {
	const now = DateTime.now().setZone('UTC-3')

	return (
		<div id='baseContainer' className={`${tw.basePadding2} ${tw.baseContainer}`}>
			<div className='flex flex-col'>
				<p className='text-lg'>Previsão do tempo</p>
				<p className='text-foreground-600'>Previsão do tempo por volta das {now.hour}:00</p>
			</div>
			<div id='cardRow' className={tw.cardRow}>
				{times.slice(now.hour, now.hour + 6).map((time, i) => {
					return (
						<div id='card' key={`${time.getDay()}${i}`} className={tw.card}>
							<p className='text-xl'>{i === 0 ? 'Agora' : `${time.getUTCHours()}:00`}</p>
							<div className='flex items-start'>
								{getWeatherIcone(
									precipitation_probability[now.hour + i],
									wind_speed_10m[now.hour + i],
									is_day[now.hour + i],
									cloud_cover[now.hour + i],
								)}
							</div>
							<p className='text-xl'>{temperature_2m[now.hour + i].toFixed(0)}°C</p>
						</div>
					)
				})}
			</div>
		</div>
	)
}

export function DaysForecastBlock({
	times = [],
	precipitation_probability_max,
	wind_speed_10m_max,
	temperature_2m_max,
	temperature_2m_min,
}: Readonly<{
	times: Date[]
	precipitation_probability_max: number[]
	wind_speed_10m_max: number[]
	temperature_2m_max: number[]
	temperature_2m_min: number[]
}>) {
	return (
		<div id='baseContainer' className={`w-full ${tw.baseContainer} gap-4`}>
			<div className='flex flex-col'>
				<p className='text-lg'>Previsão para a semana</p>
			</div>
			<div id='baseColumn' className={`w-full ${tw.baseColumn}`}>
				{times.map((time, i) => {
					return (
						<div id='row' key={time.getDate()} className={tw.row}>
							<div
								className={
									'w-full md:w-24 flex flex-col-reverse md:flex-row gap-0 md:gap-7.5 justify-end items-center'
								}
							>
								<p id='dayText' className={tw.dayText}>
									{i === 0
										? 'Hoje'
										: `${time.getUTCDate().toString().padStart(2, '0')}/${(time.getUTCMonth() + 1).toString().padStart(2, '0')}`}
								</p>
								<div className='flex items-start'>
									{getWeatherIcone(precipitation_probability_max[i], wind_speed_10m_max[i], 1)}
								</div>
							</div>
							<div
								className={
									'w-full flex flex-col-reverse md:flex-row gap-0 md:gap-7.5 justify-center items-center'
								}
							>
								<p id='temperatureText' className={tw.temperatureText}>
									{temperature_2m_min[i].toFixed(0)}°C
								</p>
								<div
									className='grow w-2 md:h-2 rounded-full'
									style={{
										background: `linear-gradient(90deg, #7EE 0%, ${(() => {
											const minTemp = Number(temperature_2m_min[i].toFixed(1))
											const maxTemp = Number(temperature_2m_max[i].toFixed(1))
											const avgTemp = (minTemp + maxTemp) / 2
											const hotPercent = (avgTemp / 40) * 100
											return `#7EE ${100 - hotPercent - 5}%, #F96414 ${100 - hotPercent + 5}%`
										})()}, #F96414 100%`,
									}}
								/>
								<p id='temperatureText' className={tw.temperatureText}>
									{temperature_2m_max[i].toFixed(0)}°C
								</p>
							</div>
						</div>
					)
				})}
			</div>
		</div>
	)
}
