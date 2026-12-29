<script lang="ts">
	import { page } from '$app/state';
	import { links, site } from '$lib/config/site';
	import { barePath, getDict, localeHref, type Locale } from '$lib/i18n';
	import HoursList from './HoursList.svelte';

	let { locale }: { locale: Locale } = $props();

	const dict = $derived(getDict(locale));

	// Phones get the actions that matter within thumb reach. On the menu itself,
	// a link to the menu is no use, so calling takes its place.
	const quickActions = $derived([
		barePath(page.url.pathname) === '/menu'
			? { href: links.call, label: dict.quick.call }
			: { href: localeHref(locale, '/menu'), label: dict.nav.menu },
		{ href: links.directions, label: dict.quick.directions },
		{ href: links.whatsapp, label: dict.quick.whatsapp }
	]);
</script>

<!-- grow: on a screen taller than the page, the footer takes what is left. -->
<footer data-paint="ink" class="grow pb-28 md:pb-10">
	<div class="shell pt-16 md:pt-24">
		<div class="grid gap-12 md:grid-cols-[3fr_5fr_4fr] md:gap-10 lg:gap-20">
			<div>
				<h2 class="text-3xl">{dict.footer.findUs}</h2>
				<address class="mt-6 not-italic">
					{site.address.street}<br />
					{site.address.postalCode}
					{site.address.city}
				</address>
				<a href={links.directions} rel="external noopener" class="mt-3 inline-block py-1 link">
					{dict.footer.directions}
				</a>
			</div>

			<div>
				<h2 class="text-3xl">{dict.footer.hours}</h2>
				<div class="mt-6"><HoursList {locale} /></div>
			</div>

			<div>
				<h2 class="text-3xl">{dict.footer.contact}</h2>
				<ul class="mt-6 grid justify-items-start gap-1">
					<li><a href={links.call} class="inline-block py-1 link">{site.phone}</a></li>
					<li>
						<a href={links.whatsapp} rel="external noopener" class="inline-block py-1 link">
							{dict.footer.whatsapp}
						</a>
					</li>
					<li><a href={links.email} class="inline-block py-1 link">{site.email}</a></li>
				</ul>
			</div>
		</div>

		<!-- Sized so each line fills the width: LOMNAVA KENKEY HOUSE is 9.1em wide. -->
		<div class="@container mt-20 md:mt-28">
			<p class="sign text-[26.6cqi] text-title md:text-[10.9cqi]">
				Lomnava
				<span class="mt-[0.2em] block text-[18.8cqi] md:mt-0 md:inline md:text-[length:inherit]">
					Kenkey House
				</span>
			</p>
		</div>

		<div class="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-2 text-[0.9375rem] text-white/75">
			<p>{dict.tagline}</p>
			<p>
				© {new Date().getFullYear()}
				{site.name} ·
				<a href="{localeHref(locale, '/about')}#photo-credits" class="link font-normal">
					{dict.about.creditsTitle}
				</a>
			</p>
		</div>
	</div>
</footer>

<!-- The view-transition-name keeps the bar in place while the page changes behind it. -->
<nav
	aria-label={dict.quick.label}
	class="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-(--z-sticky) flex rounded-full bg-ink p-1.5 font-bold text-white shadow-xl ring-1 shadow-ink/40 ring-white/25 [view-transition-name:quick-bar] md:hidden forced-colors:border"
>
	{#each quickActions as action, i (action.href)}
		<a
			href={action.href}
			rel={action.href.startsWith('https') ? 'external noopener' : undefined}
			class="flex min-h-12 flex-auto items-center justify-center rounded-full px-2 text-center {i ===
			0
				? 'bg-corn text-ink'
				: ''}"
		>
			{action.label}
		</a>
	{/each}
</nav>
