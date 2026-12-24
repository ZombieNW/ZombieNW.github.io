<script>
	import ProjectHero from '#lib/components/ProjectHero.svelte';
	import Header from '#lib/components/Header.svelte';
	import DownloadCard from '#lib/components/DownloadCard.svelte';
</script>

<svelte:head>
	<title>TradeShop - ZombieNW</title>
	<meta property="og:title" content="Tradeshop | ZombieNW" />
	<meta
		property="og:description"
		content="A simple, no-nonsense trade shop chest plugin for Minecraft Paper."
	/>
</svelte:head>

<Header />

<ProjectHero title="TradeShop" img="./assets/tradeshop/icon.png" color="amber" />

<div class="mx-4 md:mx-12 lg:w-2/3 lg:mx-auto">
	<h1 class="text-5xl md:text-6xl font-bold">TradeShop</h1>

	<h2 class="text-3xl font-bold mt-8 mb-3 text-gray-100">About</h2>
	<p class="text-lg leading-relaxed text-gray-300">
		I am the "Forever DM" of Minecraft Server Admins. I've been server admin-ing for like 8 years.
		Time and time again I've had to update someone else's mod or plugin because players want to play
		on a specific version of the game. This time, I've decided to take matters into my own hands by
		making the plugin myself. This way, I can update it when the new version comes out and it looks
		like responsibility.
	</p>

	<h2 class="text-3xl font-bold mt-8 mb-3 text-gray-100">Setup Instructions</h2>
	<ul class="list-disc list-inside space-y-2 text-lg leading-relaxed text-gray-300">
		<li>Download TradeShop for your server version.</li>
		<li>Put .jar in <code>/plugins</code> folder.</li>
		<li>Restart server.</li>
		<li>Place sign on a container block (chest, barrel, shulker, etc).</li>
		<li>
			Type out the following format:
			<pre class="my-2 w-fit min-w-44"><code class="text-center"
					>[Shop]<br />X ItemName<br />for<br />Y ItemName</code
				></pre>
		</li>
		<li>
			Note! ItemName must be a valid
			<a
				href="https://jd.papermc.io/paper/1.21.1/org/bukkit/Material.html"
				class="text-amber-300 hover:text-amber-200 underline underline-offset-2 transition-colors duration-200"
				>Bukkit Material</a
			>. Case/space doesn't matter.
		</li>
		<li>
			Alternatively:
			<pre class="my-2 w-fit min-w-44"><code class="text-center"
					>[Shop]<br />X [Hand]<br />for<br />Y [Hand]</code
				></pre>
			Use <code>[Hand]</code> as a placeholder, then right click the sign with the items.
		</li>
		<li>If successful, the sign will reformat itself.</li>
		<li>Right click the sign to trade!</li>
	</ul>

	<h2 class="text-3xl font-bold mt-8 mb-3 text-gray-100">Download</h2>
	<DownloadCard
		title="TradeShop"
		desc="Download from Modrinth"
		link="https://modrinth.com/plugin/znw-tradeshop"
		img="./assets/tradeshop/icon.png"
		color="amber"
	/>
</div>
