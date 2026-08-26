export interface MeteoAPIResponse {
	longitude: number
	latitude: number
	current: {
		time: Date
		temperature_2m: number
		precipitation: number
		cloud_cover: number
		wind_speed_10m: number
		relative_humidity_2m: number
		rain: number
		is_day: boolean
	}
	hourly: {
		time: Date[]
		temperature_2m: number[]
		wind_speed_10m: number[]
		cloud_cover: number[]
		rain: number[]
		relative_humidity_2m: number[]
		precipitation_probability: number[]
		is_day: number[]
	}
	daily: {
		precipitation_hours: number[]
		precipitation_probability_max: number[]
		precipitation_sum: number[]
		sunrise: Date[]
		sunset: Date[]
		temperature_2m_max: number[]
		temperature_2m_min: number[]
		time: Date[]
		wind_speed_10m_max: number[]
		shortwave_radiation_sum: number[]
	}
}
