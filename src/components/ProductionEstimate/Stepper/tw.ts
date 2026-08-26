export const tw = {
	container: 'mx-auto flex max-w-2xl items-start justify-center',
	stepDivisor: 'flex items-start',
	stepContainer: 'flex w-32 flex-col items-center text-center sm:w-40',
	step: 'flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-300',
	activatedStep: 'border-cyan-700 bg-cyan-700 text-white shadow-[1px_3px_8px_rgba(54,183,186,0.7)]',
	currentStep: 'border-cyan-900 bg-cyan-900 text-white shadow-[1px_3px_8px_rgba(54,183,186,0.4)]',
	inactivatedStep: 'border-cyan-900 bg-card text-cyan-900',
	stepLabel: 'mt-3 text-sm font-medium leading-5 transition-colors duration-300',

	stepperLine: 'mt-5 h-0.5 w-10 rounded-full transition-colors duration-300 sm:w-16',
}
