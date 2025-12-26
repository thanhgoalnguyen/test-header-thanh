export default {
	beforeMount(el: HTMLElement, binding: any) {
		const handler = (event: MouseEvent) => {
			if (!el.contains(event.target as Node)) {
				binding.value?.()
			}
		}
			; (el as any)._clickOutsideHandler = handler
		document.addEventListener('click', handler)
	},
	unmounted(el: HTMLElement) {
		document.removeEventListener('click', (el as any)._clickOutsideHandler)
	}
}
