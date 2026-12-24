<script>
	import Space from '#lib/components/Space.svelte';
	import { getColors } from '#lib/colors.js';

	let { title = '', img = '', color = 'white' } = $props();

	let colors = $derived(getColors(color));
</script>

<div class="relative h-[60vh] w-full overflow-hidden bg-gray-950">
	<div class="absolute inset-0 z-0">
		<div
			class="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-gray-950"
			style="background-color: {colors.hero}"
		></div>

		<Space backgroundColor="transparent" class="h-full w-full opacity-80" />

		<div class="absolute inset-0 bg-linear-to-t from-gray-950 via-transparent to-transparent"></div>
	</div>

	<div
		class="relative z-10 flex h-full w-full flex-col items-center justify-center gap-4 px-4 pt-16 md:px-12"
	>
		{#if title}
			<img
				src={img}
				alt="{title} project logo"
				class="max-h-1/2 max-w-full object-contain drop-shadow-2xl"
			/>
			<h1 class="text-center text-5xl font-black text-outline md:text-7xl drop-shadow-2xl">
				{title}
			</h1>
		{:else}
			<img
				src={img}
				alt="Project logo"
				class="max-h-2/3 max-w-3xl w-full object-contain drop-shadow-2xl"
			/>
		{/if}
	</div>
</div>