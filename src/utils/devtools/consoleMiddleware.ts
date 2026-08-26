export default function consoleMiddleware<T>(value: T, local = ''): T {
	if (process.env.NODE_ENV !== 'production') console.log(local, value)
	return value
}
