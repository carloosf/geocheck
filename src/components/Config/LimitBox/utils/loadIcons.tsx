import { LucideDroplets, LucideParkingCircle, LucideThermometerSun, LucideZap } from 'lucide-react'
import Image from 'next/image'
import potassiumIcon from '$/assets/svg/k_atom.svg'
import nitrogenIcon from '$/assets/svg/N_atom.svg'
import phIcon from '$/assets/svg/ph_droplet.svg'

export const loadIcon = {
	temperature: <LucideThermometerSun />,
	moisture: <LucideDroplets />,
	conductivity: <LucideZap />,
	ph: <Image height={28} width={28} src={phIcon} alt='Ícone pH' style={{ width: 'auto' }} />,
	phosphorus: <LucideParkingCircle />,
	nitrogen: (
		<Image height={28} src={nitrogenIcon} alt='Ícone nitrogênio' style={{ width: 'auto' }} />
	),
	potassium: (
		<Image height={28} src={potassiumIcon} alt='Ícone potássio' style={{ width: 'auto' }} />
	),
}
