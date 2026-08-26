'use client'

import Link from 'next/link'
import { type ReactNode, useEffect, useState } from 'react'
import {
	CoordinateBlock,
	DaysForecastBlock,
	HumidityBlock,
	RainForecastBlock,
	SolarRadiation,
	SunBlock,
	TemperatureBlock,
	WindBlock,
} from '$/components/MeteorologicStation/MacroWeather/Blocks'
import { PageSkeleton } from '$/components/MeteorologicStation/MacroWeather/skeleton'
import { useMeteoApi } from '$/hooks/useMeteoApi'
import type { MeteoAPIResponse } from '$/interfaces/responses/meteoAPI'

export default function MacrowheatherPage(): ReactNode {
	const { getWeather } = useMeteoApi()
	const [weekWeather, setWeekWeather] = useState<MeteoAPIResponse>()

	useEffect(() => {
		const callAsync = async () => {
			const week = await getWeather(7)

			setWeekWeather(week as unknown as MeteoAPIResponse)
		}

		callAsync()

		return () => {
			setWeekWeather(undefined)
		}
	}, [getWeather])

	if (!weekWeather) {
		return <PageSkeleton />
	}

	return (
		<div className='white outline-none size-full p-6 flex flex-col items-center gap-2.5'>
			<div className='w-full flex flex-col xl:flex-row gap-2.5'>
				<div className='w-full xl:w-64 flex flex-col lg:flex-row xl:flex-col gap-2.5'>
					<TemperatureBlock
						temperature_2m={weekWeather?.current.temperature_2m}
						temperature_2m_max={weekWeather?.daily.temperature_2m_max[0]}
						temperature_2m_min={weekWeather?.daily.temperature_2m_min[0]}
					/>
					<HumidityBlock relative_humidity_2m={weekWeather?.current.relative_humidity_2m} />
					<CoordinateBlock latitude={weekWeather?.latitude} longitude={weekWeather?.longitude} />
				</div>
				<div className='grow flex flex-col gap-2.5'>
					<div className='w-full flex flex-col lg:flex-row justify-between gap-2.5'>
						<SunBlock
							sunrise={weekWeather?.daily.sunrise[0]}
							sunset={weekWeather?.daily.sunset[0]}
						/>
						<WindBlock wind_speed_10m={weekWeather?.current.wind_speed_10m} />
						<SolarRadiation
							shortwave_radiation_sum={weekWeather?.daily.shortwave_radiation_sum[0]}
						/>
					</div>
					<RainForecastBlock
						cloud_cover={weekWeather?.hourly.cloud_cover}
						is_day={weekWeather?.hourly.is_day}
						precipitation_probability={weekWeather?.hourly.precipitation_probability}
						temperature_2m={weekWeather?.hourly.temperature_2m}
						times={weekWeather?.hourly.time}
						wind_speed_10m={weekWeather?.hourly.wind_speed_10m}
					/>
				</div>
			</div>
			<div className='w-full px-5 py-2.5 flex flex-col bg-foreground-100 rounded-2xl'>
				<DaysForecastBlock
					precipitation_probability_max={weekWeather?.daily.precipitation_probability_max}
					temperature_2m_max={weekWeather?.daily.temperature_2m_max}
					temperature_2m_min={weekWeather?.daily.temperature_2m_min}
					times={weekWeather?.daily.time}
					wind_speed_10m_max={weekWeather?.daily.wind_speed_10m_max}
				/>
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
