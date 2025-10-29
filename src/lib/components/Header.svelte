<script lang="ts">
	import { page } from '$app/stores';
	import { Menu, X } from 'lucide-svelte';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	
	let isMenuOpen = false;
	let logoClickCount = 0;
	let logoClickTimer: ReturnType<typeof setTimeout>;
	
	const navigation = [
		{ name: 'Home', href: '/' },
		{ name: 'Blog', href: '/blog' },
		{ name: 'Tutorials', href: '/tutorials' },
		{ name: 'Bookmarks', href: '/bookmarks' },
		{ name: 'About', href: '/about' }
	];
	
	function toggleMenu() {
		isMenuOpen = !isMenuOpen;
	}
	
	// Secret admin access via logo clicks
	function handleLogoClick(e: MouseEvent) {
		logoClickCount++;
		
		// Clear timer
		clearTimeout(logoClickTimer);
		
		// If 5 clicks within 2 seconds, go to admin
		if (logoClickCount >= 5) {
			e.preventDefault();
			logoClickCount = 0;
			goto('/admin/login');
			return;
		}
		
		// Reset counter after 2 seconds
		logoClickTimer = setTimeout(() => {
			logoClickCount = 0;
		}, 2000);
	}
	
	// Secret admin access via Shift + Shift
	onMount(() => {
		let lastShiftTime = 0;
		
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Shift') {
				const now = Date.now();
				if (now - lastShiftTime < 500) {
					// Double shift pressed within 500ms
					goto('/admin/login');
				}
				lastShiftTime = now;
			}
		};
		
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	});
</script>

<header class="border-b border-githubBorder bg-githubBg">
	<div class="max-w-4xl mx-auto px-4">
		<div class="flex items-center justify-between h-16">
			<!-- Logo -->
			<a 
				href="/" 
				onclick={handleLogoClick}
				class="text-xl font-bold text-githubGreen hover:underline font-mono select-none"
			>
				emlogs
			</a>
			
			<!-- Desktop Navigation -->
			<nav class="hidden md:flex items-center space-x-6">
				{#each navigation as item}
					<a 
						href={item.href}
						class="text-sm font-mono transition-colors {$page.url.pathname === item.href ? 'text-githubGreen underline' : 'text-githubMuted hover:text-githubBlue'}"
					>
						{item.name}
					</a>
				{/each}
			</nav>
			
			<!-- Mobile menu button -->
			<button
				onclick={toggleMenu}
				class="md:hidden text-githubGreen"
				aria-label="Toggle menu"
			>
				{#if isMenuOpen}
					<X class="w-6 h-6" />
				{:else}
					<Menu class="w-6 h-6" />
				{/if}
			</button>
		</div>
		
		<!-- Mobile Navigation -->
		{#if isMenuOpen}
			<nav class="md:hidden py-4 border-t border-githubBorder">
				{#each navigation as item}
					<a 
						href={item.href}
						class="block py-2 text-sm font-mono transition-colors {$page.url.pathname === item.href ? 'text-githubGreen underline' : 'text-githubMuted hover:text-githubBlue'}"
						onclick={() => isMenuOpen = false}
					>
						{item.name}
					</a>
				{/each}
			</nav>
		{/if}
	</div>
</header>
