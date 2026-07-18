<script lang="ts">
	import { page } from '$app/state';
	import { getDict, localeHref, type Locale } from '$lib/i18n';
	import LangToggle from './LangToggle.svelte';

	let { locale }: { locale: Locale } = $props();

	const dict = $derived(getDict(locale));
	const links = $derived([
		{ href: localeHref(locale, '/'), label: dict.nav.home, exact: true },
		{ href: localeHref(locale, '/menu'), label: dict.nav.menu, exact: false },
		{ href: localeHref(locale, '/about'), label: dict.nav.about, exact: false },
		{ href: localeHref(locale, '/contact'), label: dict.nav.contact, exact: false }
	]);

	function isActive(href: string, exact: boolean): boolean {
		const path = page.url.pathname;
		return exact ? path === href : path === href || path.startsWith(href + '/');
	}
</script>

<header class="border-b border-ink/10 bg-bg">
	<div class="mx-auto flex max-w-5xl flex-wrap items-baseline gap-x-6 gap-y-3 px-4 py-4 sm:px-6">
		<a href={localeHref(locale, '/')} class="font-display text-xl leading-none text-clay">
			Lomnava
			<span class="text-sm text-ink">Kenkey House</span>
		</a>

		<nav aria-label="Main" class="ms-auto">
			<ul class="flex flex-wrap items-baseline gap-x-5 gap-y-2">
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
</header>
