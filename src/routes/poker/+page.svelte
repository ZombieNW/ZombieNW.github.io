<script>
	import ProjectHero from '#lib/components/ProjectHero.svelte';
	import Header from '#lib/components/Header.svelte';
	import PlayIFrame from '#lib/components/PlayIFrame.svelte';
</script>

<svelte:head>
	<title>Poker Machine - ZombieNW</title>
	<meta property="og:title" content="Poker Machine | ZombieNW" />
	<meta property="og:description" content="Video Poker game made in Godot." />
</svelte:head>

<Header />

<ProjectHero img="./assets/poker/icon.png" color="green" />

<div class="mx-4 md:mx-12 lg:w-2/3 lg:mx-auto">
	<h1 class="text-5xl md:text-6xl font-bold">Poker Machine</h1>

	<h2 class="text-3xl font-bold mt-8 mb-3 text-gray-100">About</h2>
	<p class="text-lg leading-relaxed text-gray-300">
		In February 2025, I bought a broken, decommissioned video poker machine from a yard sale. After
		trying to take the preservationist approach, many of the parts were deemed unusable. So, new
		hardware and software was my answer. The result is Poker Machine, a video poker cabinet software
		made in Godot. <s class="text-gray-400"
			>An embedded operating system version exists based on Debian 13 via the guide below.</s
		>
	</p>

	<h2 class="text-3xl font-bold mt-8 mb-3 text-gray-100">
		<a
			href="https://poker.zombienw.com"
			class="hover:text-blue-300 transition-colors duration-300"
			>Play Online</a
		>
	</h2>
	<div class="text-center my-6 md:hidden block">
		<p class="text-lg text-gray-300">Sorry, this game is not available on mobile.</p>
	</div>
	<div class="w-full max-w-3xl mx-auto md:block hidden my-4">
		<PlayIFrame />
		<h3 class="mt-6 mb-2 text-2xl font-bold">Controls</h3>
		<ul class="list-disc list-inside space-y-1 text-lg text-gray-300">
			<li>1, 2, 3, 4, 5 - Hold Cards</li>
			<li>Space - Play</li>
			<li>Enter - Play (Alternate)</li>
			<li>C - Add Credit</li>
			<li>B - Change Bet</li>
			<li>S - Select Game</li>
		</ul>
	</div>

	<h2 class="text-3xl font-bold mt-8 mb-3 text-gray-100">Credits</h2>
	<div class="text-lg text-gray-300 flex flex-col gap-1.5">
		<a
			href="https://opengameart.org/content/pixel-art-slot-machine"
			class="hover:text-blue-300 transition-colors duration-300 w-fit"
			>Slot Machine Symbols by Vircon32; CC BY 4.0</a
		>
		<a
			href="https://kenney.nl/assets/playing-cards-pack"
			class="hover:text-blue-300 transition-colors duration-300 w-fit"
			>Playing Card Textures by Kenney; CC0</a
		>
		<a
			href="https://github.com/ZombieNW/PokerMachine"
			class="hover:text-blue-300 transition-colors duration-300 w-fit"
			>Soundtrack by ZombieNW; CC BY 4.0</a
		>
		<a
			href="https://github.com/ZombieNW/PokerMachine"
			class="hover:text-blue-300 transition-colors duration-300 w-fit mt-1"
			>Additional Textures & Programming by ZombieNW</a
		>
	</div>
</div>
