<script>
	import { getColors } from '#lib/colors.js';

	const BASE_URL = 'https://zombienw.com';

	let {
		title = '',
		description = "Hi! It's me! ZombieNW. I'm a computer science student always working on something.",
		image = '/favicon.png',
		path = '',
		color = '',
		largeImage = false
	} = $props();

	let pageTitle = $derived(title ? `${title} - ZombieNW` : 'ZombieNW');
	let ogTitle = $derived(title ? `${title} | ZombieNW` : 'ZombieNW | zombienw.com');
	let imageUrl = $derived(
		image.startsWith('http') ? image : `${BASE_URL}${image.startsWith('/') ? '' : '/'}${image}`
	);
	let pageUrl = $derived(`${BASE_URL}${path.startsWith('/') || !path ? path : `/${path}`}`);
	let themeColor = $derived(color ? getColors(color).hex : '#030712');
	let cardType = $derived(largeImage ? 'summary_large_image' : 'summary');
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={description} />

	<meta property="og:site_name" content="ZombieNW" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={pageUrl} />
	<meta property="og:title" content={ogTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={imageUrl} />

	<meta name="twitter:card" content={cardType} />
	<meta name="twitter:title" content={ogTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />

	<meta name="theme-color" content={themeColor} />
</svelte:head>
