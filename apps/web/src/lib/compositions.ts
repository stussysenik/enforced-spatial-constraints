export interface Composition {
	name: string;
	blocks: { x: number; y: number; w: number; h: number; weight: number; color?: string }[];
}

export const COMPOSITIONS: Record<string, Composition> = {
	HEADER: {
		name: 'Navigation Header',
		blocks: [
			{ x: 0, y: 0, w: 48, h: 3, weight: 2, color: 'rgba(255,255,255,0.1)' },
			{ x: 2, y: 0.5, w: 4, h: 2, weight: 1, color: 'rgba(255,255,255,0.3)' },
			{ x: 38, y: 0.5, w: 8, h: 2, weight: 1, color: 'rgba(255,255,255,0.3)' }
		]
	},
	HERO: {
		name: 'Hero Section',
		blocks: [
			{ x: 0, y: 0, w: 48, h: 24, weight: 5, color: 'rgba(255,255,255,0.05)' },
			{ x: 4, y: 6, w: 20, h: 4, weight: 2, color: 'rgba(255,255,255,0.2)' },
			{ x: 4, y: 11, w: 14, h: 2, weight: 1, color: 'rgba(255,255,255,0.15)' },
			{ x: 4, y: 15, w: 6, h: 3, weight: 1, color: 'rgba(255,255,255,0.4)' }
		]
	},
	CARDS: {
		name: 'Three Card Layout',
		blocks: [
			{ x: 0, y: 0, w: 14, h: 16, weight: 1, color: 'rgba(255,255,255,0.1)' },
			{ x: 17, y: 0, w: 14, h: 16, weight: 1, color: 'rgba(255,255,255,0.1)' },
			{ x: 34, y: 0, w: 14, h: 16, weight: 1, color: 'rgba(255,255,255,0.1)' }
		]
	},
	SIDEBAR_LAYOUT: {
		name: 'Dashboard Layout',
		blocks: [
			{ x: 0, y: 0, w: 10, h: 40, weight: 3, color: 'rgba(255,255,255,0.1)' },
			{ x: 12, y: 0, w: 36, h: 4, weight: 2, color: 'rgba(255,255,255,0.1)' },
			{ x: 12, y: 6, w: 36, h: 34, weight: 1, color: 'rgba(255,255,255,0.05)' }
		]
	}
};
