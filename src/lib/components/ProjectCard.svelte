<script>
	let {
		title = 'Title',
		description = 'Description',
		img = 'https://placehold.co/600x400',
		color = 'white',
		link = '#'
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
</script>

<a
	href={link}
	target="_self"
	class="flex flex-col gap-3 border-2 p-5 rounded-xl min-h-56 hover:-translate-y-2 transition-all
	duration-300 overflow-hidden"
	style="background-color: {colorMap[color]?.bg || colorMap.white.bg}; border-color: {colorMap[color]?.border || colorMap.white.border}"
>
	<div
		class="flex flex-col-reverse sm:flex-row items-center sm:justify-between gap-4 sm:min-h-24 text-center sm:text-left"
	>
		<h1 class="text-3xl md:text-2xl xl:text-4xl font-bold leading-tight min-w-0">{title}</h1>
		<img
			src={img}
			alt="{title} project logo"
			class="h-20 sm:h-16 xl:h-20 w-auto max-w-full sm:max-w-28 xl:max-w-36 object-contain shrink-0"
		/>
	</div>
	<p class="text-lg leading-relaxed text-gray-300 text-center sm:text-left">{description}</p>
</a>
