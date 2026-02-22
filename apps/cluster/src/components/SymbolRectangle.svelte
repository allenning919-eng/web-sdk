<script lang="ts">
	import PrototypeRectangle from './../../../../packages/components-prototyping/src/components/PrototypeRectangle.svelte';
	import PrototypeAnimatorScaleInOut from './../../../../packages/components-prototyping/src/components/PrototypeAnimatorScaleInOut.svelte';
	import type { RectangleSymbolInfo, SymbolState } from '../game/types';
	import type { Snippet } from 'svelte';
	import { Container } from 'pixi-svelte';
	type Props = {
		x?: number;
		y?: number;
		alpha?: number;
		symbolInfo: RectangleSymbolInfo;
		state: SymbolState;
		oncomplete?: () => void;
		children?: Snippet;
	};
	const props: Props = $props();
	const SCALE = 0.8;
	const width = $derived(() => (props.symbolInfo.size.width ?? 50) * SCALE);
	const height = $derived(() => (props.symbolInfo.size.height ?? 50) * SCALE);
</script>

<Container x={props.x} y={props.y} alpha={props.alpha}>
	<PrototypeRectangle
		width={width()}
		height={height()}
		backgroundColor={props.symbolInfo.color}
		borderColor={0xffffff}
		borderWidth={5}
		anchor={{ x: 0.5, y: 0.5 }}
	>
		{#if props.state === 'win'}
			<PrototypeAnimatorScaleInOut
				startScale={1}
				duration={500}
				targetScale={0.75}
				complete={props.oncomplete}
			/>
		{/if}
	</PrototypeRectangle>
</Container>
