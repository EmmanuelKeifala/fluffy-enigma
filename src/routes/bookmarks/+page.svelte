<script lang="ts">
	import { onMount } from 'svelte';
	import { Bookmark, Trash2, ExternalLink } from 'lucide-svelte';
	
	let bookmarks: Array<{
		id: string;
		title: string;
		excerpt: string;
		url: string;
		date: string;
	}> = $state([]);
	
	onMount(() => {
		loadBookmarks();
	});
	
	function loadBookmarks() {
		const stored = localStorage.getItem('bookmarks');
		bookmarks = stored ? JSON.parse(stored) : [];
	}
	
	function removeBookmark(id: string) {
		if (confirm('Remove this bookmark?')) {
			bookmarks = bookmarks.filter(b => b.id !== id);
			localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
		}
	}
	
	function clearAll() {
		if (confirm('Clear all bookmarks? This cannot be undone.')) {
			bookmarks = [];
			localStorage.setItem('bookmarks', JSON.stringify([]));
		}
	}
	
	function formatDate(dateString: string) {
		const date = new Date(dateString);
		return date.toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric'
		});
	}
</script>

<svelte:head>
	<title>Bookmarks - emlogs</title>
	<meta name="description" content="Your saved blog posts" />
</svelte:head>

<div class="container max-w-4xl mx-auto px-4 py-8 font-mono">
	<div class="mb-8 flex items-center justify-between">
		<div>
			<h1 class="text-3xl font-bold text-githubGreen mb-2">$ cat ~/bookmarks</h1>
			<p class="text-githubMuted">Your saved blog posts ({bookmarks.length})</p>
		</div>
		{#if bookmarks.length > 0}
			<button
				onclick={clearAll}
				class="px-4 py-2 border border-githubBorder text-red-400 hover:bg-githubBg transition-colors text-sm"
			>
				Clear All
			</button>
		{/if}
	</div>
	
	{#if bookmarks.length === 0}
		<div class="border border-githubBorder bg-githubCard p-12 text-center">
			<Bookmark class="w-16 h-16 mx-auto mb-4 text-githubMuted" />
			<h2 class="text-xl font-bold text-githubText mb-2">No bookmarks yet</h2>
			<p class="text-githubMuted mb-6">
				Start bookmarking posts you want to read later
			</p>
			<a
				href="/blog"
				class="inline-block px-6 py-3 bg-githubGreen text-githubBg font-bold hover:bg-[#2ea043] transition-colors"
			>
				Browse Blog Posts
			</a>
		</div>
	{:else}
		<div class="space-y-4">
			{#each bookmarks as bookmark (bookmark.id)}
				<div class="border border-githubBorder bg-githubCard p-6 hover:bg-[#1c2128] transition-colors">
					<div class="flex justify-between items-start gap-4">
						<div class="flex-1">
							<a href={bookmark.url} class="block group">
								<h3 class="text-lg font-semibold text-githubBlue mb-2 group-hover:underline">
									{bookmark.title}
								</h3>
								<p class="text-sm text-githubMuted mb-3 leading-relaxed">
									{bookmark.excerpt}
								</p>
								<div class="flex items-center gap-4 text-xs text-githubMuted">
									<span>Saved {formatDate(bookmark.date)}</span>
									<span class="flex items-center gap-1">
										<ExternalLink class="w-3 h-3" />
										View Post
									</span>
								</div>
							</a>
						</div>
						<button
							onclick={() => removeBookmark(bookmark.id)}
							class="p-2 border border-githubBorder text-red-400 hover:bg-githubBg transition-colors"
							title="Remove bookmark"
						>
							<Trash2 class="w-4 h-4" />
						</button>
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>
