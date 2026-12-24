<script>
	import { getColors } from '#lib/colors.js';

	let {
		title = 'Title',
		description = 'Description',
		img = 'https://placehold.co/600x400',
		color = 'white',
		link = '#'
	} = $props();

	let colors = $derived(getColors(color));
</script>

<a
	href={link}
	target="_self"
	class="flex flex-col gap-3 border-2 p-5 rounded-xl min-h-56 hover:-translate-y-2 transition-all
	duration-300 overflow-hidden"
	style="background-color: {colors.bg}; border-color: {colors.border};"
>
	<div
		class="flex flex-col-reverse sm:flex-row items-center sm:justify-between gap-4 sm:min-h-24 text-center sm:text-left"
	>
		<h2 class="text-3xl md:text-2xl xl:text-4xl font-bold leading-tight min-w-0">{title}</h2>
		<img
			src={img}
			alt="{title} project logo"
			class="h-20 sm:h-16 xl:h-20 w-auto max-w-full sm:max-w-28 xl:max-w-36 object-contain shrink-0"
		/>
	</div>
	<p class="text-lg leading-relaxed text-gray-300 text-center sm:text-left">{description}</p>
</a>
