import { createMachine, assign } from 'xstate';
import { applyConstraints, snapToGrid } from './constraints';

export interface Block {
	id: string;
	x: number;
	y: number;
	w: number;
	h: number;
	weight: number;
	color: string;
}

export type EditorContext = {
	blocks: Block[];
	gridSize: number;
	selectedId: string | null;
	draggingId: string | null;
	autoRelax: boolean;
};

export type EditorEvent =
	| { type: 'SELECT'; id: string | null }
	| { type: 'ADD_BLOCK'; x: number; y: number }
	| {
			type: 'ADD_COMPOSITION';
			x: number;
			y: number;
			composition: { blocks: Omit<Block, 'id' | 'color'>[] };
	  }
	| { type: 'UPDATE_BLOCK'; id: string; updates: Partial<Block> }
	| { type: 'DELETE_BLOCK'; id: string }
	| { type: 'CLEAR_CANVAS' }
	| { type: 'START_DRAG'; id: string }
	| { type: 'STOP_DRAG' }
	| { type: 'TOGGLE_RELAX' }
	| { type: 'RELAX' };

export const editorMachine = createMachine({
	id: 'editor',
	initial: 'idle',
	context: {
		blocks: [],
		gridSize: 20,
		selectedId: null,
		draggingId: null,
		autoRelax: true
	} as EditorContext,
	states: {
		idle: {
			on: {
				SELECT: {
					actions: assign({ selectedId: ({ event }) => event.id })
				},
				ADD_BLOCK: {
					actions: assign({
						blocks: ({ context, event }) => {
							const newBlock = {
								id: crypto.randomUUID(),
								x: event.x,
								y: event.y,
								w: 4,
								h: 2,
								weight: 1,
								color: `rgba(255, 255, 255, ${0.05 + Math.random() * 0.05})`
							};
							let blocks = [...context.blocks, newBlock];
							if (context.autoRelax) {
								blocks = applyConstraints(blocks, null);
								blocks = snapToGrid(blocks);
							}
							return blocks;
						}
					})
				},
				ADD_COMPOSITION: {
					actions: assign({
						blocks: ({ context, event }) => {
							const offset = { x: event.x, y: event.y };
							const newBlocks = event.composition.blocks.map((b: Omit<Block, 'id' | 'color'>) => ({
								...b,
								id: crypto.randomUUID(),
								x: b.x + offset.x,
								y: b.y + offset.y,
								color: b.color || `rgba(255, 255, 255, ${0.05 + Math.random() * 0.05})`
							}));
							let blocks = [...context.blocks, ...newBlocks];
							if (context.autoRelax) {
								blocks = applyConstraints(blocks, null);
								blocks = snapToGrid(blocks);
							}
							return blocks;
						}
					})
				},
				UPDATE_BLOCK: {
					actions: assign({
						blocks: ({ context, event }) => {
							let blocks = context.blocks.map((b) =>
								b.id === event.id ? { ...b, ...event.updates } : b
							);
							if (context.autoRelax) {
								blocks = applyConstraints(blocks, event.id);
								blocks = snapToGrid(blocks);
							}
							return blocks;
						}
					})
				},
				DELETE_BLOCK: {
					actions: assign({
						blocks: ({ context, event }) => context.blocks.filter((b) => b.id !== event.id),
						selectedId: ({ context, event }) =>
							context.selectedId === event.id ? null : context.selectedId
					})
				},
				CLEAR_CANVAS: {
					actions: assign({ blocks: [], selectedId: null })
				},
				START_DRAG: {
					target: 'dragging',
					actions: assign({
						draggingId: ({ event }) => event.id,
						selectedId: ({ event }) => event.id
					})
				},
				TOGGLE_RELAX: {
					actions: assign({ autoRelax: ({ context }) => !context.autoRelax })
				},
				RELAX: {
					actions: assign({
						blocks: ({ context }) => snapToGrid(applyConstraints(context.blocks, null))
					})
				}
			}
		},
		dragging: {
			on: {
				UPDATE_BLOCK: {
					actions: assign({
						blocks: ({ context, event }) => {
							let blocks = context.blocks.map((b) =>
								b.id === event.id ? { ...b, ...event.updates } : b
							);
							if (context.autoRelax) {
								blocks = applyConstraints(blocks, event.id);
							}
							return blocks;
						}
					})
				},
				STOP_DRAG: {
					target: 'idle',
					actions: assign({
						draggingId: null,
						blocks: ({ context }) => snapToGrid(context.blocks)
					})
				}
			}
		}
	}
});
