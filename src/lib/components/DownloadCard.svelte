<script>
	import { getColors } from '#lib/colors.js';

	let {
		direction = 'left',
		title = 'Title',
		desc = 'Description',
		link = '',
		img = 'https://placehold.co/600x400',
		downloadtext = 'Download',
		color = 'white'
	} = $props();

	let colors = $derived(getColors(color));
	let isRight = $derived(direction === 'right');
</script>

<div
	class="flex flex-col md:flex-row items-center gap-6 md:gap-8 p-6 my-4 md:min-h-60 shadow-lg border-2 rounded-xl transition-all duration-300 hover:-translate-y-1 {isRight
		? 'md:flex-row-reverse'
		: ''}"
	style="background-color: {colors.bg}; border-color: {colors.border};"
>
	<div class="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left gap-3">
		<h3 class="text-3xl md:text-4xl font-bold leading-tight">{title}</h3>
		<p class="text-lg leading-relaxed text-gray-300">{desc}</p>
		{#if link}
			<a
				href={link}
				class="mt-2 inline-flex items-center justify-center px-8 py-3 border-2 rounded-xl font-medium transition-all duration-300 hover:scale-[103%] w-full sm:w-auto"
				style="background-color: {colors.bg}; border-color: {colors.border};"
			>
				{downloadtext}
			</a>
		{/if}
	</div>
	<div class="hidden md:flex md:w-1/2 items-center justify-center">
		<img src={img} alt={title} class="max-h-52 w-auto max-w-full object-contain rounded-xl" />
	</div>
</div>
