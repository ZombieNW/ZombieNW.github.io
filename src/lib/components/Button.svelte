<script>
	let { text = '', href = '', color = 'white' } = $props();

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
</script>

<a
	{href}
	class="inline-flex items-center justify-center gap-2 border-2 rounded-xl px-6 py-3 my-2 font-medium hover:-translate-y-1 transition-all duration-300"
	style="background-color: {colors.bg}; border-color: {colors.border};"
>
	{text}
</a>
