import { getContext, setContext } from 'svelte';

const PROTOTYPE_OBJECT_NS = '@@prototype_object_';

export function setPrototypeObjectContext(value: any) {
	setContext(PROTOTYPE_OBJECT_NS, value);
}

export function getPrototypeObjectContext() {
	return getContext(PROTOTYPE_OBJECT_NS) as any;
}
