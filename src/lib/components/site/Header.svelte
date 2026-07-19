<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { getDict, localeHref, type Locale } from '$lib/i18n';
	import LangToggle from './LangToggle.svelte';

	let { locale }: { locale: Locale } = $props();

	let open = $state(false);

	const dict = $derived(getDict(locale));
	const links = $derived([
		{ href: localeHref(locale, '/'), label: dict.nav.home, exact: true },
		{ href: localeHref(locale, '/menu'), label: dict.nav.menu, exact: false },
		{ href: localeHref(locale, '/about'), label: dict.nav.about, exact: false },
		{ href: localeHref(locale, '/contact'), label: dict.nav.contact, exact: false }
	]);

	afterNavigate(() => {
		open = false;
	});

	function isActive(href: string, exact: boolean): boolean {
		const path = page.url.pathname;
		return exact ? path === href : path === href || path.startsWith(href + '/');
	}
</script>

<svelte:window
	onkeydown={(e) => {
		if (e.key === 'Escape') open = false;
	}}
/>

<header class="border-b border-ink/10 bg-bg">
	<div class="mx-auto max-w-5xl px-4 sm:px-6">
		<div class="flex items-center justify-between gap-6 py-4">
			<a href={localeHref(locale, '/')} class="font-display text-xl leading-none text-clay">
				Lomnava
				<span class="text-sm text-ink">Kenkey House</span>
			</a>

			<div class="hidden items-center gap-6 md:flex">
				<nav aria-label="Main">
					<ul class="flex items-baseline gap-x-5">
						{#each links as link (link.href)}
							<li>
								<a
									href={link.href}
									aria-current={isActive(link.href, link.exact) ? 'page' : undefined}
									class="font-medium text-muted underline-offset-4 hover:text-ink aria-[current]:text-clay aria-[current]:underline"
								>
									{link.label}
								</a>
							</li>
						{/each}
					</ul>
				</nav>
				<LangToggle {locale} />
			</div>

			<button
				type="button"
				aria-expanded={open}
				aria-controls="mobile-nav"
				onclick={() => (open = !open)}
				class="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink hover:bg-surface md:hidden"
			>
				<span class="sr-only">{open ? dict.closeMenu : dict.openMenu}</span>
				<svg
					viewBox="0 0 24 24"
					width="24"
					height="24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					aria-hidden="true"
					class="transition-transform duration-200 ease-out-quart"
					class:rotate-90={open}
				>
					{#if open}
						<path d="M6 6l12 12M18 6L6 18" />
					{:else}
						<path d="M4 7h16M4 12h16M4 17h16" />
					{/if}
				</svg>
			</button>
		</div>

		{#if open}
			<nav id="mobile-nav" aria-label="Main" class="motion-drop md:hidden">
				<ul class="flex flex-col gap-1 border-t border-ink/10 py-3">
					{#each links as link (link.href)}
						<li>
							<a
								href={link.href}
								aria-current={isActive(link.href, link.exact) ? 'page' : undefined}
								onclick={() => (open = false)}
								class="block rounded-lg px-3 py-2.5 font-medium text-muted hover:bg-surface hover:text-ink aria-[current]:bg-surface aria-[current]:text-clay"
							>
								{link.label}
							</a>
						</li>
					{/each}
					<li class="mt-2 px-3 pb-2">
						<LangToggle {locale} />
					</li>
				</ul>
			</nav>
		{/if}
	</div>
</header>
