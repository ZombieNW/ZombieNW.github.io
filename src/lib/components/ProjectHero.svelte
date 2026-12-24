<script>
	import Space from '#lib/components/Space.svelte';

	let { title = '', img = '', color = '' } = $props();

	const colorMap = {
		green: 'rgb(34 197 94 / 0.4)',
		red: 'rgb(239 68 68 / 0.4)',
		blue: 'rgb(59 130 246 / 0.4)',
		amber: 'rgb(245 158 11 / 0.4)',
		white: 'rgb(255 255 255 / 0.4)',
		black: 'rgb(0 0 0 / 0.4)',
		purple: 'rgb(168 85 247 / 0.4)',
		pink: 'rgb(236 72 153 / 0.4)',
		indigo: 'rgb(99 102 241 / 0.4)',
		teal: 'rgb(20 184 166 / 0.4)',
		cyan: 'rgb(6 182 212 / 0.4)',
		orange: 'rgb(249 115 22 / 0.4)',
		gray: 'rgb(107 114 128 / 0.4)'
	};
</script>

<div class="relative h-[60vh] w-full overflow-hidden bg-gray-950">
	<div class="absolute inset-0 z-0">
		<div
			class="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-gray-950"
			style="background-color: {colorMap[color] || colorMap.white}"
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