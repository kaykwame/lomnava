<script lang="ts">
	import { site } from '$lib/config/site';
	import { getDict, type Locale } from '$lib/i18n';
	import HoursList from './HoursList.svelte';

	let { locale }: { locale: Locale } = $props();

	const dict = $derived(getDict(locale));
</script>

<footer class="bg-clay-deep text-white">
	<div class="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
		<div>
			<p class="font-display text-2xl">Lomnava</p>
			<p class="mt-1 text-white/75">{dict.tagline}</p>
		</div>

		<div>
			<h2 class="font-display text-lg">{dict.footer.findUs}</h2>
			<address class="mt-3 text-white/85 not-italic">
				{site.address.street}<br />
				{site.address.postalCode}
				{site.address.city}
			</address>
			<a
				href={site.mapsUrl}
				rel="external noopener"
				class="mt-2 inline-block font-medium text-maize underline underline-offset-4 hover:text-white"
			>
				{dict.footer.directions}
			</a>
		</div>

		<div>
			<h2 class="font-display text-lg">{dict.footer.hours}</h2>
			<div class="mt-3 text-white/85">
				<HoursList {locale} />
			</div>
			<ul class="mt-4 space-y-1">
				<li>
					<a href="tel:{site.phone.replaceAll(' ', '')}" class="text-white/85 hover:text-white">
						{site.phone}
					</a>
				</li>
				<li>
					<a
						href="https://wa.me/{site.whatsapp}"
						rel="external noopener"
						class="text-white/85 hover:text-white"
					>
						{dict.footer.whatsapp}
					</a>
				</li>
				<li>
					<a href="mailto:{site.email}" class="text-white/85 hover:text-white">{site.email}</a>
				</li>
			</ul>
		</div>
	</div>

	<div class="border-t border-white/15">
		<p class="mx-auto max-w-5xl px-4 py-4 text-sm text-white/60 sm:px-6">
			© {new Date().getFullYear()}
			{site.name}
		</p>
	</div>
</footer>
