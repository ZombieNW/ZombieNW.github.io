// function to inject 3 latest youtube videos on the home page
export async function load() {
	const RSS_URL = 'https://www.youtube.com/feeds/videos.xml?channel_id=UCUcsNSlibCUVYKtCa6uHFMg';

	try {
		const response = await fetch(RSS_URL);
		const xml = await response.text();

		// <yt:videoId>VIDEO_ID</yt:videoId>
		const videoIdRegex = /<yt:videoId>(.*?)<\/yt:videoId>/g;
		const videoIds = [];
		let match;

		while ((match = videoIdRegex.exec(xml)) !== null) {
			videoIds.push(match[1]);
		}

		return {
			latestVideos: videoIds.slice(0, 3)
		};
	} catch (e) {
		console.error('YouTube feed error:', e);
		return {
			latestVideos: []
		};
	}
}
