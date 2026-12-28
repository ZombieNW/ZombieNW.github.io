<script>
	import Hero from '#lib/components/Hero.svelte';
	import Header from '#lib/components/Header.svelte';
	import YouTubeVideo from '#lib/components/YouTubeVideo.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import Meta from '#lib/components/Meta.svelte';

	let { data } = $props();
</script>

<Meta image="/banner.png" largeImage color="purple" />

<Header />

<Hero />

<div class="mx-4 md:mx-12 lg:w-4/5 lg:mx-auto">
	<a href="/projects" target="_self" class="text-5xl md:text-6xl font-bold">Projects</a>
	<div class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 my-8">
		<ProjectCard
			title="ArchOpen"
			description="File association manager for RetroArch on Windows. Open games simpler and faster."
			color="blue"
			img="./assets/archopen/icon.png"
			link="/archopen"
		/>
		<ProjectCard
			title="Poker Machine"
			description="Video poker cabinet software made in Godot. Play it online!"
			color="green"
			img="./assets/poker/icon.png"
			link="/poker"
		/>
		<ProjectCard
			title="TradeShop"
			description="A simple, no-nonsense item trade chest shop plugin for Minecraft."
			color="amber"
			img="./assets/tradeshop/icon.png"
			link="/tradeshop"
		/>
		<ProjectCard
			title="Embedabbl"
			description="Quickly embed roms and other files into your website."
			color="purple"
			img="./assets/embedabbl/icon.png"
			link="https://embedabbl.zombienw.com/"
		/>
		<ProjectCard
			title="CalcBattles"
			description="Fast paced Battle RPG for learning Calculus."
			color="red"
			img="./assets/calcbattles/logo.png"
			link="/calcbattles"
		/>
		<ProjectCard
			title="OnyxLib"
			description="PaperMC custom item creation library."
			color="pink"
			img="./assets/onyxlib/icon.png"
			link="https://onyx.zombienw.com/"
		/>
	</div>
	<a
		href="/projects"
		target="_self"
		class="flex flex-col gap-1 border-2 p-5 rounded-xl hover:-translate-y-2 transition-all
	duration-300 overflow-hidden bg-gray-700/20 border-gray-700 my-8 mb-20"
	>
		<h2 class="text-3xl md:text-4xl font-bold">More Projects</h2>
		<p class="text-lg text-gray-300">See a more complete list of things I've made.</p>
	</a>

	<a href="https://youtube.com/ZombieNW" class="text-5xl md:text-6xl font-bold">Videos</a>

	<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 my-8 mb-20">
		{#each data.latestVideos as videoId, i}
			<div class={i === 0 ? 'md:col-span-2 lg:row-span-2' : ''}>
				<YouTubeVideo videoID={videoId} class={i === 0 ? 'lg:h-full' : ''} />
			</div>
		{/each}
	</div>

	<h2 class="text-5xl md:text-6xl font-bold">About Me</h2>
	<div class="w-full md:flex items-center justify-center my-8">
		<div class="flex justify-center items-center md:mr-12 md:w-1/3 w-full">
			<img
				src="profile.png"
				class="w-full mx-auto md:mx-0 -rotate-5 hover:rotate-5 transition-all duration-300"
				alt="ZombieNW's avatar, also known as a Blob"
			/>
		</div>
		<div class="md:flex-1 md:m-0 m-4">
			<h3 class="md:text-6xl text-4xl font-extrabold text-center md:text-left">
				Hi, it's me, ZombieNW!
			</h3>
			<p class="text-2xl indent-8 mt-4 leading-relaxed text-gray-300">
				I'm a computer science student always working on <i>something</i>. I've been programming,
				making YouTube videos, and playing piano since I was about 10 years old. I still love doing
				all these things! <br /> <br />
				Contact me at
				<a
					href="mailto:zombienw@gmail.com"
					class="text-blue-300 hover:text-blue-200 underline underline-offset-2 transition-colors duration-300"
					>zombienw@gmail.com</a
				>
			</p>
		</div>
	</div>
</div>
