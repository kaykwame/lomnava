<script lang="ts">
	import { site } from '$lib/config/site';
	import { getDict } from '$lib/i18n';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const dict = $derived(getDict(data.locale));
</script>

<!-- Phase A placeholder — the real home page lands in Phase C. -->
<section class="bg-clay px-4 py-24 text-white sm:px-6">
	<div class="mx-auto max-w-5xl">
		<h1 class="text-4xl sm:text-5xl">{site.name}</h1>
		<p class="mt-4 max-w-prose text-lg text-white/85">{dict.tagline}</p>
	</div>
</section>
