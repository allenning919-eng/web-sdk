<script lang="ts">
	import { Tween } from 'svelte/motion';
	import { type Snippet } from 'svelte';
	import { setPrototypeObjectContext } from '../utils';

	type Props = {
		startAlpha?: number;
		children?: Snippet;
		localTransform: {
			scale: number;
			rotation: number;
			alpha: number;
			x: number;
			y: number;
		};
	};

	let {
		startAlpha,
		children,
		localTransform = $bindable({
			scale: 1,
			rotation: 0,
			alpha: 1,
			x: 0,
			y: 0,
		}),
	}: Props = $props();

	const x = new Tween(0);
	const y = new Tween(0);
	const scale = new Tween(1);
	const rotation = new Tween(0);
	const alpha = new Tween(startAlpha ?? 1);

	setPrototypeObjectContext({
		x,
		y,
		scale,
		rotation,
		alpha,
	});

	$effect(() => {
		localTransform.scale = scale.current;
	});
	$effect(() => {
		localTransform.rotation = rotation.current;
	});
	$effect(() => {
		localTransform.alpha = alpha.current;
	});
	$effect(() => {
		localTransform.x = x.current;
	});
	$effect(() => {
		localTransform.y = y.current;
	});
</script>

{@render children?.()}
