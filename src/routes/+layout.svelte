<script lang="ts">
	import { onNavigate } from '$app/navigation';
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();

	/** The plate of the dish a link points at ("/menu#waakye"), if this page shows it. */
	function linkedPlate(hash: string | undefined): HTMLElement | null {
		if (!hash) return null;
		return document.querySelector(`[data-plate="${CSS.escape(hash.slice(1))}"]`);
	}

	/** Clicking on before a page change is done cuts it short, which isn't an error. */
	function ignore() {}

	// Roll up the shutter between pages where the View Transitions API exists;
	// falls through to instant navigation elsewhere (and under reduced motion,
	// where the CSS disables the transition animations).
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;

		const hash = navigation.to?.url.hash;
		linkedPlate(hash)?.style.setProperty('view-transition-name', 'plate');

		return new Promise((resolve) => {
			const transition = document.startViewTransition(async () => {
				resolve();
				await navigation.complete.catch(ignore);
				linkedPlate(hash)?.style.setProperty('view-transition-name', 'plate');
			});
			transition.ready.catch(ignore);
			transition.finished.finally(() => {
				linkedPlate(hash)?.style.removeProperty('view-transition-name');
			});
		});
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="icon" href="/favicon.png" sizes="48x48" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
</svelte:head>
{@render children()}
