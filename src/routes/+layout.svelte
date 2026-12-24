<script>
	import './layout.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.png" />
	<title>ZombieNW</title>
	<base target="_blank" />

	<meta property="og:title" content="ZombieNW | zombienw.com" />
	<meta
		property="og:description"
		content="Hi! It's me! ZombieNW. I'm a computer science student always working on something."
	/> <meta property="og:type" content="website" />
	<meta property="og:url" content="https://zombienw.com" />
	<meta property="og:image" content="https://zombienw.com/banner.png" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="ZombieNW | zombienw.com" />
	<meta
		name="twitter:description"
		content="Hi! It's me! ZombieNW. I'm a computer science student always working on something."
	/> <meta name="twitter:image" content="https://zombienw.com/banner.png" />

	<meta name="theme-color" content="#030712" />
</svelte:head>

{@render children()}

<footer class="w-full py-6 text-center text-gray-400 mt-8 z-20 relative">
	by ZombieNW with ❤️ {new Date().getFullYear()}
</footer>
