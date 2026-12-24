<script>
	let {
		direction = 'left',
		title = 'Title',
		desc = 'Description',
		link = '',
		img = 'https://placehold.co/600x400',
		downloadtext = 'Download',
		color = 'white'
	} = $props();

	const colorMap = {
		green: { bg: 'rgb(34 197 94 / 0.1)', border: 'rgb(34 197 94 / 0.3)' },
		red: { bg: 'rgb(239 68 68 / 0.1)', border: 'rgb(239 68 68 / 0.3)' },
		blue: { bg: 'rgb(59 130 246 / 0.1)', border: 'rgb(59 130 246 / 0.3)' },
		amber: { bg: 'rgb(245 158 11 / 0.1)', border: 'rgb(245 158 11 / 0.3)' },
		white: { bg: 'rgb(255 255 255 / 0.1)', border: 'rgb(255 255 255 / 0.3)' },
		black: { bg: 'rgb(0 0 0 / 0.1)', border: 'rgb(128 128 128 / 0.3)' },
		purple: { bg: 'rgb(168 85 247 / 0.1)', border: 'rgb(168 85 247 / 0.3)' },
		pink: { bg: 'rgb(236 72 153 / 0.1)', border: 'rgb(236 72 153 / 0.3)' },
		indigo: { bg: 'rgb(99 102 241 / 0.1)', border: 'rgb(99 102 241 / 0.3)' },
		teal: { bg: 'rgb(20 184 166 / 0.1)', border: 'rgb(20 184 166 / 0.3)' },
		cyan: { bg: 'rgb(6 182 212 / 0.1)', border: 'rgb(6 182 212 / 0.3)' },
		orange: { bg: 'rgb(249 115 22 / 0.1)', border: 'rgb(249 115 22 / 0.3)' },
		gray: { bg: 'rgb(107 114 128 / 0.1)', border: 'rgb(107 114 128 / 0.3)' }
	};

	let colors = $derived(colorMap[color] || colorMap.white);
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
