<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import mark from '$lib/assets/favicon.svg';
	import { site } from '$lib/config/site';
	import { getDict, localeHref, type Locale } from '$lib/i18n';
	import HoursList from './HoursList.svelte';
	import LangToggle from './LangToggle.svelte';

	let { locale }: { locale: Locale } = $props();

	let open = $state(false);
	let toggle = $state<HTMLButtonElement>();

	const dict = $derived(getDict(locale));
	const home = $derived({ href: localeHref(locale, '/'), label: dict.nav.home, exact: true });
	const links = $derived([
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
		if (e.key !== 'Escape' || !open) return;
		open = false;
		// The focused link just disappeared; without this, keyboards start over at the top.
		toggle?.focus();
	}}
/>

<!-- Tabbing past the last link leaves the open menu, so it closes behind you. -->
<header
	data-paint={open ? 'ink' : undefined}
	class="relative z-(--z-overlay)"
	onfocusout={(e) => {
		if (e.relatedTarget instanceof Node && !e.currentTarget.contains(e.relatedTarget)) open = false;
	}}
>
	<div class="shell flex items-center justify-between gap-6 py-4 md:py-5">
		<a href={home.href} aria-label={site.name} class="group flex items-center gap-2.5">
			<img
				src={mark}
				alt=""
				width="48"
				height="48"
				class="size-12 transition-[rotate] duration-700 ease-out-expo group-hover:rotate-180"
			/>
			<!-- Two lines cut to the same width: 5.255em × 0.708 = 3.721em. -->
			<span class="grid gap-1 sign text-[1.8rem]">
				Lomnava
				<span class="text-[0.708em]">Kenkey House</span>
			</span>
		</a>

		<div class="hidden items-center gap-x-8 md:flex">
			<nav aria-label={dict.nav.label}>
				<ul class="flex items-baseline gap-x-7">
					{#each links as link (link.href)}
						<li>
							<a
								href={link.href}
								aria-current={isActive(link.href, link.exact) ? 'page' : undefined}
								class="font-bold decoration-[3px] underline-offset-8 hover:underline aria-[current]:underline"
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
			bind:this={toggle}
			type="button"
			aria-expanded={open}
			aria-controls="mobile-nav"
			onclick={() => (open = !open)}
			class="-mr-2 inline-flex size-12 items-center justify-center rounded-full md:hidden"
		>
			<span class="sr-only">{open ? dict.closeMenu : dict.openMenu}</span>
			<span class="relative block h-4 w-7" aria-hidden="true">
				{#each ['top-0.5', 'bottom-0.5'] as position, i (position)}
					<span
						class="absolute inset-x-0 h-1 rounded-full bg-current transition-[translate,rotate] duration-200 ease-out-quart forced-colors:bg-[ButtonText] {position} {open
							? ['translate-y-1 rotate-45', '-translate-y-1 -rotate-45'][i]
							: ''}"
					></span>
				{/each}
			</span>
		</button>
	</div>

	{#if open}
		<nav
			id="mobile-nav"
			aria-label={dict.nav.label}
			class="fixed inset-0 -z-10 flex motion-drop flex-col justify-between gap-12 overflow-y-auto bg-field pt-32 pb-8 md:hidden"
		>
			<ul class="shell grid gap-8">
				{#each [home, ...links] as link (link.href)}
					<li>
						<a
							href={link.href}
							aria-current={isActive(link.href, link.exact) ? 'page' : undefined}
							onclick={() => (open = false)}
							class="block sign text-[min(3.75rem,17vw)] decoration-[0.07em] underline-offset-[0.12em] aria-[current]:text-title aria-[current]:underline"
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
			<div class="shell flex flex-wrap items-center justify-between gap-4">
				<HoursList {locale} view="status" />
				<LangToggle {locale} />
			</div>
		</nav>
	{/if}
</header>
