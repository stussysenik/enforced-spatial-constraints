import type { Block } from './editor.machine';

/**
 * Applies spatial constraints to blocks.
 * Blocks push each other based on their weights and overlap.
 * This is a simple relaxation step that can be run iteratively.
 */
export function applyConstraints(blocks: Block[], draggingId: string | null): Block[] {
	const newBlocks = blocks.map((b) => ({ ...b }));

	// Iterative relaxation with higher precision and 'spring' damping
	const iterations = 10;
	const damping = 0.85;

	for (let iter = 0; iter < iterations; iter++) {
		for (let i = 0; i < newBlocks.length; i++) {
			for (let j = 0; j < newBlocks.length; j++) {
				if (i === j) continue;

				const b1 = newBlocks[i];
				const b2 = newBlocks[j];

				if (b1.id === draggingId) continue;

				const b1cx = b1.x + b1.w / 2;
				const b1cy = b1.y + b1.h / 2;
				const b2cx = b2.x + b2.w / 2;
				const b2cy = b2.y + b2.h / 2;

				const dx = b1cx - b2cx;
				const dy = b1cy - b2cy;

				const combinedW = (b1.w + b2.w) / 2;
				const combinedH = (b1.h + b2.h) / 2;

				const overlapX = combinedW - Math.abs(dx);
				const overlapY = combinedH - Math.abs(dy);

				if (overlapX > 0 && overlapY > 0) {
					// Use the 'origami' push: minimize penetration but with weighted friction
					const totalWeight = b1.weight + b2.weight;
					const force = (overlapX < overlapY ? overlapX : overlapY) * damping;
					const pushForce = b2.id === draggingId ? 1.2 : b2.weight / totalWeight;

					if (overlapX < overlapY) {
						const sign = dx > 0 ? 1 : -1;
						b1.x += force * pushForce * sign;
					} else {
						const sign = dy > 0 ? 1 : -1;
						b1.y += force * pushForce * sign;
					}
				}
			}
		}
	}

	return newBlocks;
}

/**
 * Snaps blocks to the grid.
 */
export function snapToGrid(blocks: Block[]): Block[] {
	return blocks.map((b) => ({
		...b,
		x: Math.round(b.x),
		y: Math.round(b.y),
		w: Math.round(b.w),
		h: Math.round(b.h)
	}));
}
