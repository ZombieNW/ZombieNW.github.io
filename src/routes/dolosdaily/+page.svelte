<script>
	import ProjectHero from '#lib/components/ProjectHero.svelte';
	import Header from '#lib/components/Header.svelte';
	import YouTubeVideo from '#lib/components/YouTubeVideo.svelte';
	import Button from '#lib/components/Button.svelte';
</script>

<svelte:head>
	<title>Dolos Daily - ZombieNW</title>
	<meta property="og:title" content="Dolos Daily | ZombieNW" />
	<meta property="og:description" content="A proof-of-concept AI-Generated fake news website." />
</svelte:head>

<Header />

<ProjectHero img="./assets/dolosdaily/logo.png" color="white" />

<div class="mx-4 md:mx-12 lg:w-2/3 lg:mx-auto">
	<h1 class="text-5xl md:text-6xl font-bold">Dolos Daily</h1>

	<h2 class="text-3xl font-bold mt-8 mb-3 text-gray-100">About</h2>
	<p class="text-lg leading-relaxed text-gray-300">
		Dolos Daily is an AI-Powered fake news website made for educational/demonstrational purposes.
		The website was developed in SvelteKit and Node.JS. It uses LLAMA-Node to generate news articles
		and the Unsplash API to find thumbnails. The article subjects are pulled from a static list of
		topics.
	</p>

	<h2 class="text-3xl font-bold mt-8 mb-3 text-gray-100">Website</h2>
	<Button href="https://dd.zombienw.com/" text="Dolos Daily Website" color="white" />

	<h2 class="text-3xl font-bold mt-8 mb-3 text-gray-100">Video</h2>
	<div class="w-full md:w-1/2 my-4">
		<YouTubeVideo videoID="0DeXNBOuRDo" />
	</div>
</div>
