<script lang="ts">
	import { API_AMOUNT_MULTIPLIER } from 'constants-shared/bet';
	import { onMount, type Snippet } from 'svelte';
	import { stateUrlDerived, stateReplay, stateBet, type BetModeKey } from 'state-shared';

	type Props = { children: Snippet };

	const props: Props = $props();

	const replay = async () => {
		stateReplay.game = stateUrlDerived.game();
		stateReplay.version = stateUrlDerived.version();
		stateReplay.mode = stateUrlDerived.mode();
		stateReplay.event = stateUrlDerived.event();

		stateBet.currency = stateUrlDerived.currency();
		stateBet.betAmount = stateUrlDerived.wageredBetAmount() / API_AMOUNT_MULTIPLIER;
		stateBet.activeBetModeKey = stateReplay.mode.toUpperCase() as BetModeKey;
		stateBet.wageredBetAmount = stateBet.betAmount;
	};
	onMount(() => {
		stateReplay.isReplay = stateUrlDerived.replay();
		if (stateUrlDerived.replay()) replay();
	});
</script>
