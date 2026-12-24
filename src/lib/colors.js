export const colorMap = {
	green: { bg: 'rgb(34 197 94 / 0.1)', border: 'rgb(34 197 94 / 0.3)', hero: 'rgb(34 197 94 / 0.4)' },
	red: { bg: 'rgb(239 68 68 / 0.1)', border: 'rgb(239 68 68 / 0.3)', hero: 'rgb(239 68 68 / 0.4)' },
	blue: { bg: 'rgb(59 130 246 / 0.1)', border: 'rgb(59 130 246 / 0.3)', hero: 'rgb(59 130 246 / 0.4)' },
	amber: { bg: 'rgb(245 158 11 / 0.1)', border: 'rgb(245 158 11 / 0.3)', hero: 'rgb(245 158 11 / 0.4)' },
	white: { bg: 'rgb(255 255 255 / 0.1)', border: 'rgb(255 255 255 / 0.3)', hero: 'rgb(255 255 255 / 0.4)' },
	black: { bg: 'rgb(0 0 0 / 0.1)', border: 'rgb(128 128 128 / 0.3)', hero: 'rgb(0 0 0 / 0.4)' },
	purple: { bg: 'rgb(168 85 247 / 0.1)', border: 'rgb(168 85 247 / 0.3)', hero: 'rgb(168 85 247 / 0.4)' },
	pink: { bg: 'rgb(236 72 153 / 0.1)', border: 'rgb(236 72 153 / 0.3)', hero: 'rgb(236 72 153 / 0.4)' },
	indigo: { bg: 'rgb(99 102 241 / 0.1)', border: 'rgb(99 102 241 / 0.3)', hero: 'rgb(99 102 241 / 0.4)' },
	teal: { bg: 'rgb(20 184 166 / 0.1)', border: 'rgb(20 184 166 / 0.3)', hero: 'rgb(20 184 166 / 0.4)' },
	cyan: { bg: 'rgb(6 182 212 / 0.1)', border: 'rgb(6 182 212 / 0.3)', hero: 'rgb(6 182 212 / 0.4)' },
	orange: { bg: 'rgb(249 115 22 / 0.1)', border: 'rgb(249 115 22 / 0.3)', hero: 'rgb(249 115 22 / 0.4)' },
	gray: { bg: 'rgb(107 114 128 / 0.1)', border: 'rgb(107 114 128 / 0.3)', hero: 'rgb(107 114 128 / 0.4)' }
};

export function getColors(color) {
	return colorMap[color] || colorMap.white;
}
