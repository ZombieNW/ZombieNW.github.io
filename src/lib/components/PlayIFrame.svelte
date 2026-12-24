<script>
	import { getColors } from '#lib/colors.js';

	let { src = 'https://poker.zombienw.com', title = 'Poker Machine', color = 'white' } = $props();

	let isPlaying = $state(false);
	let container = $state();
	let colors = $derived(getColors(color));

	function handlePlay() {
		isPlaying = true;
	}

	function toggleFullscreen() {
		if (document.fullscreenElement) {
			document.exitFullscreen();
		} else {
			container.requestFullscreen();
		}
	}
</script>

<div class="flex flex-col w-full gap-2">
	<div
		class="relative w-full bg-black aspect-video rounded-xl overflow-hidden border-2 shadow-lg"
		style="border-color: {colors.border};"
		bind:this={container}
	>
		{#if !isPlaying}
			<button
				class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/90 hover:bg-white rounded-full cursor-pointer flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-xl"
				onclick={handlePlay}
				aria-label="Play {title}"
			>
				<svg viewBox="0 0 24 24" fill="currentColor" class="w-9 h-9 text-gray-800 ml-1">
					<path d="M8 5v14l11-7z" />
				</svg>
			</button>
		{:else}
			<iframe
				{src}
				{title}
				frameborder="0"
				allowfullscreen
				class="absolute top-0 left-0 w-full h-full pointer-events-auto"
			></iframe>
		{/if}
	</div>
	<div
		class="border-2 px-6 py-3 flex items-center justify-between rounded-xl shadow-lg"
		style="background-color: {colors.bg}; border-color: {colors.border};"
	>
		<a class="text-xl font-bold transition-colors duration-300 hover:underline" href={src}>{title}</a>
		<div class="flex items-center gap-3">
			<button
				onclick={isPlaying ? () => (isPlaying = false) : handlePlay}
				class="flex items-center gap-2 px-4 py-2 border-2 text-white rounded-lg transition-all duration-200 hover:scale-[103%] cursor-pointer"
				style="background-color: {colors.bg}; border-color: {colors.border};"
				aria-label={isPlaying ? `Stop ${title}` : `Play ${title}`}
			>
				{#if isPlaying}
					<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
						<rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
					</svg>
					<span class="font-medium">Stop</span>
				{:else}
					<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
						<path d="M8 5v14l11-7z" />
					</svg>
					<span class="font-medium">Play</span>
				{/if}
			</button>
			<button
				onclick={toggleFullscreen}
				class="flex items-center gap-2 px-4 py-2 border-2 text-white rounded-lg transition-all duration-200 hover:scale-[103%] cursor-pointer"
				style="background-color: {colors.bg}; border-color: {colors.border};"
				aria-label="Toggle fullscreen"
			>
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4">
					<path
						d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
					/>
				</svg>
				<span class="font-medium">Fullscreen</span>
			</button>
		</div>
	</div>
</div>
