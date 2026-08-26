function highlightText(element: HTMLElement, regex: RegExp) {
	const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null)

	let node: Text | null
	const nodesToProcess: Text[] = []
	for (node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
		if (node.nodeValue && regex.test(node.nodeValue)) {
			nodesToProcess.push(node)
		}
	}
	for (const textNode of nodesToProcess) {
		const span = document.createElement('span')
		const parts = textNode.nodeValue?.split(regex) || []
		let i = 0
		for (const part of parts) {
			if (part.match(regex)) {
				const highlight = document.createElement('mark')
				highlight.className =
					'outline-none bg-dark-blue-200 focus:bg-dark-blue-800 focus:text-dark-blue-100 hover:bg-dark-blue-300 text-dark-blue-900'
				highlight.tabIndex = 0
				highlight.onclick = (e) => {
					e.stopPropagation()
					e.preventDefault()
					highlight.focus()
				}
				highlight.onkeydown = (e) => {
					const input = document.getElementById('searchItems')
					if (e.key === 'Escape') {
						input?.focus()
						return
					}
					if (e.key === 'Tab') {
						const allHighlightsNodeList = document.getElementsByTagName('mark')
						const allHighlights = Array.from(allHighlightsNodeList)

						const currentIndex = allHighlights.indexOf(highlight)
						let newIndex: number
						e.preventDefault()
						highlight.blur()
						if (e.shiftKey) {
							newIndex = currentIndex - 1
							if (newIndex < 0) {
								input?.focus()
								return
							}
							allHighlights[newIndex].focus()
							return
						}
						newIndex = currentIndex + 1
						if (newIndex >= allHighlights.length) {
							input?.focus()
							return
						}
						allHighlights[newIndex].focus()
						return
					}
				}
				const whatIsIt = textNode.nodeValue?.match(regex)
				highlight.textContent = whatIsIt?.[i] || ''
				span.appendChild(highlight)
				i++
			} else {
				span.appendChild(document.createTextNode(part))
			}
		}
		textNode.parentNode?.replaceChild(span, textNode)
	}
}

function removeHighlights(element: HTMLElement) {
	const highlights = element.querySelectorAll('mark')
	for (const highlight of highlights) {
		const parent = highlight.parentNode
		if (parent) {
			parent.replaceChild(document.createTextNode(highlight.textContent || ''), highlight)
			parent.normalize()
		}
	}
}

export { highlightText, removeHighlights }
