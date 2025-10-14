<script lang="ts">
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { onMount } from 'svelte';
	import { initEasterEggs } from '$lib/utils/easter-eggs';
	
	let { children } = $props();
	
	onMount(() => {
		initEasterEggs();
	});
</script>

<div class="min-h-screen flex flex-col bg-[--background] text-[--foreground]">
	<Header />
	
	<main class="flex-1">
		{@render children?.()}
	</main>
	
	<Footer />
</div>
