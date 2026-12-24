<script>
	let { videoID = '', class: className = '' } = $props();
</script>

<iframe
	id="ytplayer"
	title="YouTube Video Player"
	type="text/html"
	src="https://www.youtube.com/embed/{videoID}?autoplay=0"
	frameborder="0"
	class="rounded-xl w-full aspect-video outline-2 outline-gray-50/50 hover:scale-[103%] transition-all duration-300 {className}"
></iframe>