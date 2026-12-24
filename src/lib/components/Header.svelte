<script>
	import Fa from 'svelte-fa';
	import { faShoppingBag } from '@fortawesome/free-solid-svg-icons';
	import { faGithub, faYoutube, faDiscord } from '@fortawesome/free-brands-svg-icons';
</script>

<header class="fixed top-0 z-50 h-16 w-full border-b border-white/10 bg-gray-950/60 backdrop-blur-md">
	<div
		class="mx-auto flex h-full w-full items-center justify-between gap-4 px-4 md:px-12 lg:w-4/5 lg:px-0"
	>
		<a
			href="/"
			target="_self"
			class="flex shrink-0 items-center gap-2 transition-all duration-300 hover:scale-105"
		>
			<img src="/favicon.png" alt="ZombieNW Logo" class="h-9 md:h-10" />
			<span
				class="text-xl font-bold text-shadow-lg transition-all duration-300 md:text-2xl lg:text-3xl"
			>
				ZombieNW
			</span>
		</a>

		<nav class="flex items-center gap-4 md:gap-6">
			<a
				href="/projects"
				target="_self"
				class="hidden text-lg font-medium text-gray-200 transition-colors duration-300 hover:text-white sm:inline-block"
			>
				Projects
			</a>
			<span class="hidden h-5 w-px bg-white/20 sm:inline-block"></span>
			<a
				href="https://store.zombienw.com"
				aria-label="Store"
				class="text-xl text-gray-200 transition-all duration-300 hover:scale-110 hover:text-emerald-400 md:text-2xl"
			>
				<Fa icon={faShoppingBag} />
			</a>
			<a
				href="https://youtube.com/c/ZombieNW"
				aria-label="YouTube"
				class="text-xl text-gray-200 transition-all duration-300 hover:scale-110 hover:text-rose-500 md:text-2xl"
			>
				<Fa icon={faYoutube} />
			</a>
			<a
				href="https://github.com/ZombieNW"
				aria-label="GitHub"
				class="text-xl text-gray-200 transition-all duration-300 hover:scale-110 hover:text-white md:text-2xl"
			>
				<Fa icon={faGithub} />
			</a>
			<a
				href="https://discord.gg/tKFMy85"
				aria-label="Discord"
				class="text-xl text-gray-200 transition-all duration-300 hover:scale-110 hover:text-indigo-400 md:text-2xl"
			>
				<Fa icon={faDiscord} />
			</a>
		</nav>
	</div>
</header>
