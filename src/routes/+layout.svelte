<script>
	import './layout.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.png" />
	<base target="_blank" />
</svelte:head>

{@render children()}

<footer class="w-full py-6 text-center text-gray-400 mt-8 z-20 relative">
	by ZombieNW with ❤️ {new Date().getFullYear()}
</footer>
