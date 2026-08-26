import { LucideAtom, LucideInfo, LucideTestTubeDiagonal } from 'lucide-react'
import { type DragEvent, memo, type ReactNode, useRef, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { tw } from './tw'

export const FormContent = memo(function FormContent(): ReactNode {
	const { pending } = useFormStatus()
	const [fileName, setFileName] = useState('')
	const [rememberFileName, setRememberFileName] = useState('')
	const [scheme, setScheme] = useState<'neutral' | 'green' | 'red'>('neutral')
	const [rememberScheme, setRememberScheme] = useState(scheme)
	const inputFileRef = useRef<HTMLInputElement | null>(null)

	const resultScheme = {
		neutral: {
			buttonText: 'Selecionar arquivo.',
			color: '',
		},
		green: {
			buttonText: 'Substituir outro arquivo.',
			color: 'oklch(0.40 0.10 248)',
		},
		red: {
			buttonText: 'Formato de arquivo inválido. Substituir outro arquivo.',
			color: '#EA4040',
		},
	}

	const dropHandler = (event: DragEvent<HTMLButtonElement>) => {
		event.preventDefault()

		if (event.dataTransfer.items) {
			const item = event.dataTransfer.items[0]
			const file = item.getAsFile()
			handleFile(file)
		}
	}

	const onDragLeave = (event: DragEvent<HTMLButtonElement>) => {
		if (event.currentTarget.contains(event.relatedTarget as Node | null)) {
			return
		}
		setFileName(rememberFileName)
		setScheme(rememberScheme)
	}

	const dragOverHandler = (event: DragEvent<HTMLButtonElement>) => {
		event.preventDefault()
		if (event.dataTransfer.items) {
			const item = event.dataTransfer.items[0]
			if (!item) return
			if (item?.kind === 'file' && item?.type === 'application/pdf') {
				setFileName('')
				setScheme('green')
			} else {
				setFileName('')
				setScheme('red')
			}
		}
	}

	const handleFile = (file: File | null) => {
		if (!file) {
			return
		}

		const dataTransfer = new DataTransfer()
		dataTransfer.items.add(file)
		if (inputFileRef.current) {
			inputFileRef.current.files = dataTransfer.files
		}

		if (file.type !== 'application/pdf') {
			setScheme('red')
			setFileName(file.name)
			return
		}

		setFileName(file.name)
		setRememberFileName(file.name)
		setScheme('green')
		setRememberScheme('green')
	}

	return (
		<>
			<div className={`col-span-4 ${tw.container}`}>
				<div className={tw.containerTitle}>
					<LucideInfo className={tw.titleIcon} />
					<h2 className={tw.title}>Informações gerais</h2>
				</div>
				<div className={`${tw.inputContainer} p-4`}>
					<label htmlFor='analysisDate' className={tw.label}>
						Data da análise:
					</label>
					<input
						className={`${tw.inputDate} h-12`}
						type='date'
						required
						name='analysisDate'
						id='analysisDate'
						disabled={pending}
					/>
				</div>
			</div>
			<div className={`col-span-2 ${tw.container}`}>
				<div className={tw.containerTitle}>
					<LucideTestTubeDiagonal className={tw.titleIcon} />
					<h2 className={tw.title}>Propriedades químicas</h2>
				</div>
				<div className='p-4 grid grid-cols-3 gap-4'>
					<div className={tw.inputContainer}>
						<label htmlFor='cationExchangeCapacity' className={tw.label}>
							CTC:
						</label>
						<input
							name='cationExchangeCapacity'
							id='cationExchangeCapacity'
							disabled={pending}
							type='number'
							min={0}
							max={99.99}
							step='0.01'
							className={tw.input}
						/>
					</div>
					<div className={tw.inputContainer}>
						<label htmlFor='waterDispersibleClay' className={tw.label}>
							ADA:
						</label>
						<input
							name='waterDispersibleClay'
							id='waterDispersibleClay'
							disabled={pending}
							type='number'
							min={0}
							max={99.99}
							step='0.01'
							className={`${tw.input}`}
						/>
					</div>
					<div className={tw.inputContainer}>
						<label htmlFor='organicMatter' className={tw.label}>
							Matéria orgânica:
						</label>
						<input
							name='organicMatter'
							id='organicMatter'
							disabled={pending}
							type='number'
							min={0}
							max={99.99}
							step='0.01'
							className={tw.input}
						/>
					</div>
					<div className={tw.inputContainer}>
						<label htmlFor='magnesium' className={tw.label}>
							Mg:
						</label>
						<input
							name='magnesium'
							id='magnesium'
							disabled={pending}
							type='number'
							min={0}
							max={9999.99}
							step='0.01'
							className={tw.input}
						/>
					</div>
					<div className={tw.inputContainer}>
						<label htmlFor='zinc' className={tw.label}>
							Zn:
						</label>
						<input
							name='zinc'
							id='zinc'
							disabled={pending}
							type='number'
							min={0}
							max={9999.99}
							step='0.01'
							className={tw.input}
						/>
					</div>
				</div>
			</div>
			<div className={`col-span-2 ${tw.container}`}>
				<div className={tw.containerTitle}>
					<LucideAtom className={tw.titleIcon} />
					<h2 className={tw.title}>Propriedades Físicas</h2>
				</div>
				<div className='p-4 grid grid-cols-3 gap-4'>
					<div className={tw.inputContainer}>
						<label htmlFor='density' className={tw.label}>
							Densidade:
						</label>
						<input
							name='density'
							id='density'
							disabled={pending}
							type='number'
							min={0}
							max={99.99}
							step='0.01'
							className={tw.input}
						/>
					</div>
					<div className={tw.inputContainer}>
						<label htmlFor='porosity' className={tw.label}>
							Porosidade:
						</label>
						<input
							name='porosity'
							id='porosity'
							disabled={pending}
							type='number'
							min={0}
							max={99.99}
							step='0.01'
							className={tw.input}
						/>
					</div>
					<div className='w-full flex font flex-col gap-2 justify-center items-start'>
						<label htmlFor='soilTexture' className={tw.label}>
							Textura do solo:
						</label>
						<select
							name='soilTexture'
							id='soilTexture'
							disabled={pending}
							className={`${tw.input}`}
						>
							<option value=''>Selecionar</option>
							<option value='clayey'>Argiloso</option>
							<option value='sandy'>Arenoso</option>
							<option value='silty'>Siltoso</option>
						</select>
					</div>
				</div>
			</div>
			<div className='w-full p-4 flex flex-row justify-between items-center col-span-4 bg-white border border-foreground-200 rounded-2xl gap-4'>
				<div className='w-3/4 h-full flex flex-col gap-2 justify-center items-start'>
					<label htmlFor='soilTexture' className={tw.label}>
						{'Laudo do laboratório (PDF):'}
					</label>
					<button
						type='button'
						style={{ borderColor: resultScheme[scheme].color }}
						className={`${tw.fileInput} w-full h-28 p-4 border-dashed border-2 border-spacing-2 flex flex-col justify-center items-center gap-2`}
						onClick={() => {
							inputFileRef.current?.click()
						}}
						onDragLeave={onDragLeave}
						onDrop={dropHandler}
						onDragOver={dragOverHandler}
					>
						<p className='text-base font-medium' style={{ color: resultScheme[scheme].color }}>
							{fileName}
						</p>
						<p className='text-dark-blue-700 hover:text-dark-blue-500 font-medium text-sm'>
							{resultScheme[scheme].buttonText}
						</p>
						<input
							type='file'
							name='file'
							id='file'
							ref={inputFileRef}
							disabled={pending}
							className={'hidden'}
							onChange={(e) => {
								e.preventDefault()
								if (e.target.files?.item(0)) {
									handleFile(e.target.files.item(0))
								}
							}}
							accept='application/pdf'
						/>
					</button>
				</div>
				<div className='w-1/4 p-2 h-full flex justify-center items-center'>
					<button type='submit' disabled={pending} className={tw.button}>
						Enviar
					</button>
				</div>
			</div>
		</>
	)
})
