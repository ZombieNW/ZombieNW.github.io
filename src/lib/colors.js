export const colorMap = {
	green: {
		bg: 'rgb(34 197 94 / 0.1)',
		border: 'rgb(34 197 94 / 0.3)',
		hero: 'rgb(34 197 94 / 0.4)',
		hex: '#22c55e'
	},
	red: {
		bg: 'rgb(239 68 68 / 0.1)',
		border: 'rgb(239 68 68 / 0.3)',
		hero: 'rgb(239 68 68 / 0.4)',
		hex: '#ef4444'
	},
	blue: {
		bg: 'rgb(59 130 246 / 0.1)',
		border: 'rgb(59 130 246 / 0.3)',
		hero: 'rgb(59 130 246 / 0.4)',
		hex: '#3b82f6'
	},
	amber: {
		bg: 'rgb(245 158 11 / 0.1)',
		border: 'rgb(245 158 11 / 0.3)',
		hero: 'rgb(245 158 11 / 0.4)',
		hex: '#f59e0b'
	},
	white: {
		bg: 'rgb(255 255 255 / 0.1)',
		border: 'rgb(255 255 255 / 0.3)',
		hero: 'rgb(255 255 255 / 0.4)',
		hex: '#ffffff'
	},
	black: {
		bg: 'rgb(0 0 0 / 0.1)',
		border: 'rgb(128 128 128 / 0.3)',
		hero: 'rgb(0 0 0 / 0.4)',
		hex: '#030712'
	},
	purple: {
		bg: 'rgb(168 85 247 / 0.1)',
		border: 'rgb(168 85 247 / 0.3)',
		hero: 'rgb(168 85 247 / 0.4)',
		hex: '#a855f7'
	},
	pink: {
		bg: 'rgb(236 72 153 / 0.1)',
		border: 'rgb(236 72 153 / 0.3)',
		hero: 'rgb(236 72 153 / 0.4)',
		hex: '#ec4899'
	},
	indigo: {
		bg: 'rgb(99 102 241 / 0.1)',
		border: 'rgb(99 102 241 / 0.3)',
		hero: 'rgb(99 102 241 / 0.4)',
		hex: '#6366f1'
	},
	teal: {
		bg: 'rgb(20 184 166 / 0.1)',
		border: 'rgb(20 184 166 / 0.3)',
		hero: 'rgb(20 184 166 / 0.4)',
		hex: '#14b8a6'
	},
	cyan: {
		bg: 'rgb(6 182 212 / 0.1)',
		border: 'rgb(6 182 212 / 0.3)',
		hero: 'rgb(6 182 212 / 0.4)',
		hex: '#06b6d4'
	},
	orange: {
		bg: 'rgb(249 115 22 / 0.1)',
		border: 'rgb(249 115 22 / 0.3)',
		hero: 'rgb(249 115 22 / 0.4)',
		hex: '#f97316'
	},
	gray: {
		bg: 'rgb(107 114 128 / 0.1)',
		border: 'rgb(107 114 128 / 0.3)',
		hero: 'rgb(107 114 128 / 0.4)',
		hex: '#6b7280'
	}
};

export function getColors(color) {
	return colorMap[color] || colorMap.white;
}
