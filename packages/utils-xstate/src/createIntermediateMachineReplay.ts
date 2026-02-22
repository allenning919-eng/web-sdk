import { setup, assign } from 'xstate';
import { context, type Context } from './machineContext';
import type { PrimaryMachines } from './types';

export const createIntermediateMachineReplay = (actors: {
	replayGame: PrimaryMachines['replayGame'];
	playGame: PrimaryMachines['playGame'];
}) => {
	const machine = setup({
		types: {} as {
			context: Context;
		},
		actors,
	}).createMachine({
		context,
		id: 'replay',
		initial: 'fetching',
		states: {
			fetching: {
				invoke: {
					id: 'replayGame',
					src: 'replayGame',
					onDone: [{ actions: assign(({ context: _, event }) => event.output), target: 'play' }],
					onError: [
						{
							target: 'end',
						},
					],
				},
			},
			play: {
				invoke: {
					id: 'playGame',
					src: 'playGame',
					input: ({ context }) => ({
						bet: context.bet,
					}),
					onDone: [{ target: 'end' }],
				},
			},
			end: {
				type: 'final',
			},
		},
	});
	return machine;
};
