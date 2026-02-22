<script lang="ts">
	import { Rectangle, type PixiPoint } from 'pixi-svelte';
	import type { Snippet } from 'svelte';
	import PrototypeBase from './PrototypeBase.svelte';
	import { scale } from 'svelte/transition';

	type Props = {
		x?: number;
		y?: number;
		alpha?: number;
		color?: number;
		width?: number;
		height?: number;
		anchor?: PixiPoint;
		rotation?: number;
		scale?: number;
		backgroundColor?: number;
		backgroundAlpha?: number;
		borderColor?: number;
		borderWidth?: number;
		children?: Snippet;
		localChildren?: Snippet<
			[
				{
					scale: number;
					alpha: number;
					rotation: number;
					x: number;
					y: number;
				},
			]
		>;
	};

	const props: Props = $props();

	let localTransform = $state({
		scale: 1,
		rotation: 0,
		alpha: 1,
		x: 0,
		y: 0,
	});
</script>

<PrototypeBase bind:localTransform>
	{#snippet children()}
		<Rectangle
			x={props.x ?? 0 + localTransform.x}
			y={props.y ?? 0 + localTransform.y}
			width={props.width ?? 50}
			height={props.height ?? 50}
			anchor={props.anchor}
			rotation={props.rotation}
			scale={props.scale}
			backgroundColor={props.backgroundColor}
			backgroundAlpha={props.backgroundAlpha}
			borderColor={props.borderColor ?? 0}
			borderWidth={props.borderWidth ?? 0}
		/>
		{@render props.localChildren?.({
			scale: localTransform.scale,
			alpha: localTransform.alpha,
			rotation: localTransform.rotation,
			x: localTransform.x,
			y: localTransform.y,
		})}
		{@render props.children?.()}
	{/snippet}
</PrototypeBase>
