import type { NextRequest, NextResponse } from 'next/server'

const isProd = process.env.NODE_ENV === 'production'

function cookieName(name: string) {
	const cookieName = isProd ? `__Host-${name}` : name

	return cookieName
}

export function setCookie(
	response: NextResponse,
	name: string,
	cookieValue: string,
	cookieExpiration: number,
) {
	response.cookies.set(cookieName(name), cookieValue, {
		httpOnly: true,
		secure: isProd,
		sameSite: isProd ? 'none' : 'lax',
		path: '/',
		maxAge: cookieExpiration,
	})
}

export function deleteCookies(response: NextResponse, names: string[]) {
	names.forEach((name) => {
		deleteCookie(response, name)
	})
}
function deleteCookie(response: NextResponse, name: string) {
	response.cookies.delete({
		name: cookieName(name),
		secure: isProd,
		sameSite: isProd ? 'none' : 'lax',
		path: '/',
		maxAge: 0,
	})
}

export function getCookies(request: NextRequest, names: string[]) {
	const cookies = names.map((name) => {
		return getCookie(request, name)
	})

	return cookies
}

function getCookie(request: NextRequest, name: string) {
	const cookie = request.cookies.get(cookieName(name))?.value

	return cookie
}
