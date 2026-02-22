<script lang="ts">
	import { SECOND } from 'constants-shared/time';
	import { waitForTimeout } from 'utils-shared/wait';
	import { quadIn as defaultEasing } from 'svelte/easing';
	import { getPrototypeObjectContext } from '../utils';

	type Props = {
		complete?: () => void;
		startScale?: number;
		targetScale?: number;
		duration?: number;
		delay?: number;
		easing?: number;
	};
	const props: Props = $props();

	const { scale } = getPrototypeObjectContext();

	const animate = async () => {
		await waitForTimeout(props.delay ?? 0);
		scale.set(props.startScale ?? 1, { duration: 0 });
		await scale.set(props.targetScale ?? 1, {
			duration: props.duration ?? SECOND,
			easing: props.easing ?? defaultEasing,
		});

		await scale.set(props.startScale ?? 1, {
			duration: props.duration ?? SECOND,
			easing: props.easing ?? defaultEasing,
		});
		if (props.complete) props.complete();
	};
	$effect(() => {
		animate();
	});
</script>
