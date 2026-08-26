import { fetchWeatherApi } from 'openmeteo'
import { useCallback, useMemo } from 'react'
import { useMeteorologicStore } from '$/stores/meteorologicStore'

export function useMeteoApi() {
	const { coordinates } = useMeteorologicStore()
	const params = useMemo(
		() => ({
			latitude: coordinates.lat,
			longitude: coordinates.lng,
			daily: [
				'precipitation_hours',
				'precipitation_sum',
				'precipitation_probability_max',
				'temperature_2m_min',
				'temperature_2m_max',
				'wind_speed_10m_max',
				'shortwave_radiation_sum',
				'sunrise',
				'sunset',
			],
			hourly: [
				'temperature_2m',
				'wind_speed_10m',
				'cloud_cover',
				'rain',
				'precipitation_probability',
				'relative_humidity_2m',
				'is_day',
			],
			current: [
				'temperature_2m',
				'precipitation',
				'rain',
				'wind_speed_10m',
				'relative_humidity_2m',
				'cloud_cover',
				'is_day',
			],
			timezone: 'America/Sao_Paulo',
		}),
		[coordinates],
	)

	const getWeather = useCallback(
		async (forecast_days: number) => {
			const url = 'https://api.open-meteo.com/v1/forecast'
			try {
				const responses = await fetchWeatherApi(url, { ...params, forecast_days })
				const response = responses[0]

				const latitude = response.latitude()
				const longitude = response.longitude()
				const current = response.current()
				const hourly = response.hourly()
				const daily = response.daily()

				const utcOffsetSeconds = response.utcOffsetSeconds()

				const weatherData = {
					longitude,
					latitude,
					current: {
						time: new Date((Number(current?.time()) + utcOffsetSeconds) * 1000),
						temperature_2m: current?.variables(0)?.value(),
						precipitation: current?.variables(1)?.value(),
						rain: current?.variables(2)?.value(),
						wind_speed_10m: current?.variables(3)?.value(),
						relative_humidity_2m: current?.variables(4)?.value(),
						cloud_cover: current?.variables(5)?.value(),
						is_day: current?.variables(6)?.value(),
					},
					hourly: {
						time: [...Array((Number(hourly?.timeEnd()) - Number(hourly?.time())) / 3600)].map(
							(_, i) => new Date((Number(hourly?.time()) + i * 3600 + utcOffsetSeconds) * 1000),
						),
						temperature_2m: hourly?.variables(0)?.valuesArray(),
						wind_speed_10m: hourly?.variables(1)?.valuesArray(),
						cloud_cover: hourly?.variables(2)?.valuesArray(),
						rain: hourly?.variables(3)?.valuesArray(),
						precipitation_probability: hourly?.variables(4)?.valuesArray(),
						relative_humidity_2m: hourly?.variables(5)?.valuesArray(),
						is_day: hourly?.variables(6)?.valuesArray(),
					},
					daily: {
						time: [...Array((Number(daily?.timeEnd()) - Number(daily?.time())) / 86400)].map(
							(_, i) => new Date((Number(daily?.time()) + i * 86400 + utcOffsetSeconds) * 1000),
						),
						precipitation_hours: daily?.variables(0)?.valuesArray(),
						precipitation_sum: daily?.variables(1)?.valuesArray(),
						precipitation_probability_max: daily?.variables(2)?.valuesArray(),
						temperature_2m_min: daily?.variables(3)?.valuesArray(),
						temperature_2m_max: daily?.variables(4)?.valuesArray(),
						wind_speed_10m_max: daily?.variables(5)?.valuesArray(),
						shortwave_radiation_sum: daily?.variables(6)?.valuesArray(),
						sunrise: [...Array(daily?.variables(7)?.valuesInt64Length())].map(
							(_, i) =>
								new Date((Number(daily?.variables(7)?.valuesInt64(i)) + utcOffsetSeconds) * 1000),
						),
						sunset: [...Array(daily?.variables(8)?.valuesInt64Length())].map(
							(_, i) =>
								new Date((Number(daily?.variables(8)?.valuesInt64(i)) + utcOffsetSeconds) * 1000),
						),
					},
				}

				await fetch('/api/logger', {
					method: 'POST',
					body: JSON.stringify({
						level: 'info',
						scope: 'HOOK',
						resource: 'GET /',
						message: 'Dados meteorológicos recebidos',
						url: 'https://api.open-meteo.com/v1/forecast',
					}),
				})

				return weatherData
			} catch {
				await fetch('/api/logger', {
					method: 'POST',
					body: JSON.stringify({
						level: 'warn',
						scope: 'HOOK',
						resource: 'GET /',
						message: 'Erro ao buscar dados meteorológicos',
						url: 'https://api.open-meteo.com/v1/forecast',
					}),
				})
			}
		},
		[params],
	)

	return { getWeather }
}
