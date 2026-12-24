<script>
	import ProjectHero from '#lib/components/ProjectHero.svelte';
	import Header from '#lib/components/Header.svelte';
	import DownloadCard from '#lib/components/DownloadCard.svelte';
</script>

<svelte:head>
	<title>CalcBattles - ZombieNW</title>
	<meta property="og:title" content="CalcBattles | ZombieNW" />
	<meta property="og:description" content="A fast-paced Calculus battle RPG for Android." />
</svelte:head>

<Header />

<ProjectHero img="./assets/calcbattles/logo.png" color="red" title="CalcBattles" />

<div class="mx-4 md:mx-12 lg:w-2/3 lg:mx-auto">
	<h1 class="text-5xl md:text-6xl font-bold">CalcBattles</h1>

	<h2 class="text-3xl font-bold mt-8 mb-3 text-gray-100">About</h2>
	<p class="text-lg leading-relaxed text-gray-300">
		CalcBattles is a fast-paced battle RPG for learning Calculus. Players fight monsters through
		levels by answering flash cards. The game was made for a regional app development competition.
	</p>

	<h2 class="text-3xl font-bold mt-8 mb-3 text-gray-100">Screenshots</h2>
	<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 my-6 mb-12">
		<img
			src="./assets/calcbattles/1.webp"
			alt="CalcBattles' first screenshot"
			class="mx-auto w-full max-w-xs rounded-xl border-2 border-red-500/20 shadow-lg"
		/>
		<img
			src="./assets/calcbattles/2.webp"
			alt="CalcBattles' second screenshot"
			class="mx-auto w-full max-w-xs rounded-xl border-2 border-red-500/20 shadow-lg"
		/>
		<img
			src="./assets/calcbattles/3.webp"
			alt="CalcBattles' third screenshot"
			class="mx-auto w-full max-w-xs rounded-xl border-2 border-red-500/20 shadow-lg"
		/>
	</div>

	<h2 class="text-3xl font-bold mt-8 mb-3 text-gray-100">Download</h2>
	<DownloadCard
		title="CalcBattles"
		desc="Download from Github Releases - Android Only"
		link="https://github.com/ZombieNW/CalcBattles/releases"
		img="./assets/calcbattles/logo.png"
		color="red"
	/>
</div>
