import {
	LucideCloudMoon,
	LucideCloudRain,
	LucideCloudy,
	LucideMoon,
	LucideSun,
	LucideWind,
} from 'lucide-react'
import { ThunderCloud } from '$/components/Svg/ThunderCloud'

export const getWeatherIcone = (
	precipitation_probability: number,
	wind_speed_10m: number,
	is_day: number,
	cloud_cover?: number,
) => {
	if (precipitation_probability >= 60) {
		if (wind_speed_10m >= 30) {
			return <ThunderCloud />
		}
		return <LucideCloudRain />
	}
	if (wind_speed_10m >= 30) {
		return <LucideWind />
	}
	if (is_day === 1) {
		if (cloud_cover && cloud_cover >= 33) {
			return <LucideCloudy />
		}
		return <LucideSun />
	}
	if (cloud_cover && cloud_cover >= 33) {
		return <LucideCloudMoon />
	}
	return <LucideMoon />
}
