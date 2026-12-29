<script lang="ts">
	import parcels640 from '$lib/assets/photos/parcels-640.webp';
	import parcels960 from '$lib/assets/photos/parcels-960.webp';
	import Seo from '$lib/components/site/Seo.svelte';
	import { photoCredits } from '$lib/config/photos';
	import { getDict } from '$lib/i18n';
	import { lineWidth } from '$lib/sign';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const dict = $derived(getDict(data.locale));
	const t = $derived(dict.about);
</script>

<Seo
	locale={data.locale}
	path="/about"
	title={dict.seo.about.title}
	description={dict.seo.about.description}
/>

<div class="overflow-x-clip pt-6 pb-20 md:pt-8 md:pb-28">
	<div class="shell">
		<div class="@container">
			<h1
				class="text-[19.4cqi] text-wrap md:sign-fit md:whitespace-pre-line"
				style="--width: {lineWidth(t.title)}"
			>
				{t.title}
			</h1>

			<div class="mt-14 grid items-center gap-14 md:mt-[6cqi] md:grid-cols-2 lg:gap-24">
				<div class="motion-serve md:order-last" style="--from: 16%">
					<img
						src={parcels960}
						srcset="{parcels640} 640w, {parcels960} 960w"
						sizes="(min-width: 90rem) 40rem, (min-width: 48rem) 45vw, 92vw"
						alt={t.imageAlt}
						width="960"
						height="960"
						class="plate w-full"
					/>
				</div>
				<div class="grid gap-6">
					<p class="max-w-[40ch] text-xl leading-snug font-bold lg:text-2xl">{t.p1}</p>
					<p class="max-w-[52ch] text-lg">{t.p2}</p>
					<p class="max-w-[52ch] text-lg">{t.p3}</p>
				</div>
			</div>
		</div>
	</div>
</div>

<section data-paint="pepper" class="py-20 md:py-28">
	<div class="shell">
		<h2>{t.processTitle}</h2>
		<p class="mt-7 text-lg">{t.processLead}</p>

		<ol class="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 lg:gap-y-16">
			{#each t.process as step, i (step.title)}
				<li>
					<h3 class="text-sign-m">{i + 1}. {step.title}</h3>
					<p class="mt-5 max-w-[34ch] text-lg">{step.text}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section id="photo-credits" data-paint="white" class="py-16 md:py-20">
	<div class="shell grid gap-8 md:grid-cols-[5fr_7fr] md:gap-16">
		<div>
			<h2 class="text-sign-s">{t.creditsTitle}</h2>
			<p class="mt-6 max-w-[46ch]">{t.creditsNote}</p>
		</div>
		<ul class="grid content-start gap-x-10 gap-y-2 text-[0.9375rem] lg:grid-cols-2">
			{#each photoCredits as photo (photo.sourceUrl)}
				<li>
					<a href={photo.sourceUrl} rel="external noopener" class="link font-normal">
						{photo.title}
					</a>,
					{photo.author},
					<a
						href={photo.licenceUrl}
						rel="external noopener license"
						class="link font-normal whitespace-nowrap"
					>
						{photo.licence}
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>
