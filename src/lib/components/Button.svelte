<script>
	import { getColors } from '#lib/colors.js';

	let { text = '', href = '', color = 'white' } = $props();

	let colors = $derived(getColors(color));
</script>

<a
	{href}
	class="inline-flex items-center justify-center gap-2 border-2 rounded-xl px-6 py-3 my-2 font-medium hover:-translate-y-1 transition-all duration-300"
	style="background-color: {colors.bg}; border-color: {colors.border};"
>
	{text}
</a>
