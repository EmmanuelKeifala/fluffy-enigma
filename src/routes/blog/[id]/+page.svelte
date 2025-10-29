<script lang="ts">
	import { page } from '$app/stores';
	import { Calendar, Clock, User, ArrowLeft, Share2, Bookmark, Heart } from 'lucide-svelte';
	import { onMount } from 'svelte';
	import type { PageData } from './$types';
	
	let { data } = $props<{ data: PageData }>();
	
	// Use post from database
	let post = $derived(data.post);
	let relatedPosts = $derived(data.relatedPosts || []);
	
	let isBookmarked = $state(false);
	let isLiked = $state(false);
	let likes = $state(0);
	
	// Load bookmarks and user's like status from localStorage
	onMount(() => {
		if (!post) return;
		
		// Initialize likes from post data
		likes = post.likes || 0;
		
		// Load user's like status from localStorage
		const userLiked = localStorage.getItem(`liked_${post.slug || post.id}`);
		isLiked = userLiked === 'true';
		
		// Load bookmark
		const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
		isBookmarked = bookmarks.some((b: any) => b.id === post.id);
	});
	
	function toggleBookmark() {
		if (!post) return;
		
		const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
		
		if (isBookmarked) {
			// Remove bookmark
			const filtered = bookmarks.filter((b: any) => b.id !== post.id);
			localStorage.setItem('bookmarks', JSON.stringify(filtered));
			isBookmarked = false;
			alert('Bookmark removed!');
		} else {
			// Add bookmark
			const bookmark = {
				id: post.id,
				title: post.title,
				excerpt: post.excerpt,
				url: window.location.href,
				date: new Date().toISOString()
			};
			bookmarks.push(bookmark);
			localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
			isBookmarked = true;
			alert('Post bookmarked! ✓');
		}
	}
	
	async function toggleLike() {
		if (!post) return;
		
		const wasLiked = isLiked;
		isLiked = !isLiked;
		
		try {
			// Call API to update likes count in database
			const method = isLiked ? 'POST' : 'DELETE';
			const response = await fetch(`/api/posts/${post.slug || post.id}/like`, { method });
			
			if (response.ok) {
				const data = await response.json();
				likes = data.likes;
				
				// Save user's like status to localStorage
				localStorage.setItem(`liked_${post.slug || post.id}`, isLiked.toString());
			} else {
				// Revert on error
				isLiked = wasLiked;
				alert('Failed to update like. Please try again.');
			}
		} catch (error) {
			// Revert on error
			isLiked = wasLiked;
			alert('Failed to update like. Please try again.');
		}
	}
	
	async function sharePost() {
		if (!post) return;
		
		try {
			// Try native share API first
			if (navigator.share) {
				await navigator.share({
					title: post.title,
					text: post.excerpt,
					url: window.location.href
				});
			} else {
				// Fallback: copy to clipboard
				await navigator.clipboard.writeText(window.location.href);
				alert('Link copied to clipboard! ✓');
			}
		} catch (error) {
			// If user cancels share or clipboard fails
			if ((error as Error).name !== 'AbortError') {
				alert('Failed to share. Please copy the URL manually.');
			}
		}
	}
	
	function formatDate(dateString: string): string {
		const date = new Date(dateString);
		return date.toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}
</script>

<svelte:head>
	{#if post}
		<title>{post.title} - emlogs</title>
		<meta name="description" content={post.excerpt} />
		<meta property="og:title" content={post.title} />
		<meta property="og:description" content={post.excerpt} />
		<meta property="og:image" content={post.image} />
		<meta property="og:type" content="article" />
		<meta name="twitter:card" content="summary_large_image" />
	{/if}
</svelte:head>

{#if post}
	<article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
		<!-- Back Button -->
		<div class="mb-8">
			<a 
				href="/blog" 
				class="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
			>
				<ArrowLeft class="w-4 h-4 mr-2" />
				Back to Blog
			</a>
		</div>
		
		<!-- Header -->
		<header class="mb-12">
			<!-- Tags -->
			<div class="flex flex-wrap gap-2 mb-6">
				{#each post.tags as tag}
					<span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
						{tag}
					</span>
				{/each}
			</div>
			
			<!-- Title -->
			<h1 class="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
				{post.title}
			</h1>
			
			<!-- Excerpt -->
			<p class="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
				{post.excerpt}
			</p>
			
			<!-- Meta Info -->
			<div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 border-b border-gray-200 dark:border-gray-700">
				<div class="flex items-center space-x-6 text-gray-500 dark:text-gray-400">
					<div class="flex items-center space-x-2">
						<User class="w-5 h-5" />
						<span class="font-medium">{post.author}</span>
					</div>
					<div class="flex items-center space-x-2">
						<Calendar class="w-5 h-5" />
						<span>{formatDate(post.publishedAt)}</span>
					</div>
					<div class="flex items-center space-x-2">
						<Clock class="w-5 h-5" />
						<span>{post.readTime}</span>
					</div>
				</div>
				
				<!-- Action Buttons -->
				<div class="flex items-center space-x-2">
					<button
						onclick={toggleLike}
						class="flex items-center space-x-2 px-3 py-2 rounded transition-colors {isLiked ? 'text-red-600 bg-red-50' : 'text-gray-600 hover:bg-gray-100'}"
					>
						<Heart class="w-5 h-5 {isLiked ? 'fill-current' : ''}" />
						<span class="text-sm font-medium">{likes}</span>
					</button>
					
					<button
						onclick={toggleBookmark}
						class="p-2 rounded transition-colors {isBookmarked ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-100'}"
					>
						<Bookmark class="w-5 h-5 {isBookmarked ? 'fill-current' : ''}" />
					</button>
					
					<button
						onclick={sharePost}
						class="p-2 rounded text-gray-600 hover:bg-gray-100 transition-colors"
					>
						<Share2 class="w-5 h-5" />
					</button>
				</div>
			</div>
		</header>
		
		<!-- Featured Image -->
		{#if post.image}
			<div class="mb-12">
				<img
					src={post.image}
					alt={post.title}
					class="w-full h-64 lg:h-96 object-cover rounded-xl shadow-lg"
				/>
			</div>
		{/if}
		
		<!-- Content -->
		<div class="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl prose-h4:text-xl prose-p:leading-relaxed prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 dark:prose-strong:text-white prose-code:bg-gray-100 dark:prose-code:bg-gray-800 prose-code:text-gray-800 dark:prose-code:text-gray-200 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-pre:bg-gray-900 dark:prose-pre:bg-black prose-pre:border prose-pre:border-gray-700 prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50 dark:prose-blockquote:bg-blue-900/20 prose-blockquote:px-4 prose-blockquote:py-2 prose-ul:list-disc prose-ol:list-decimal prose-li:marker:text-blue-600 dark:prose-li:marker:text-blue-400 prose-table:border-collapse prose-th:bg-gray-100 dark:prose-th:bg-gray-800 prose-th:border dark:prose-th:border-gray-700 prose-td:border dark:prose-td:border-gray-700 prose-img:rounded-lg prose-img:shadow-lg prose-hr:border-gray-300 dark:prose-hr:border-gray-700">
			{@html post.content}
		</div>
		
		<!-- Footer -->
		<footer class="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
			<div class="flex items-center justify-between">
				<div class="flex items-center space-x-4">
					<div class="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
						<User class="w-6 h-6 text-blue-600 dark:text-blue-400" />
					</div>
					<div>
						<h3 class="font-semibold text-gray-900 dark:text-white">{post.author}</h3>
						<p class="text-gray-600 dark:text-gray-400">Developer & Technical Writer</p>
					</div>
				</div>
				
				<div class="flex items-center space-x-2">
					<button
						onclick={toggleLike}
						class="flex items-center space-x-2 px-4 py-2 rounded transition-colors {isLiked ? 'text-red-600 bg-red-50' : 'text-gray-600 hover:bg-gray-100'}"
					>
						<Heart class="w-5 h-5 {isLiked ? 'fill-current' : ''}" />
						<span>{likes} likes</span>
					</button>
					
					<button
						onclick={sharePost}
						class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
					>
						Share Post
					</button>
				</div>
			</div>
		</footer>
	</article>
{:else}
	<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
		<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
			Post Not Found
		</h1>
		<p class="text-xl text-gray-600 dark:text-gray-400 mb-8">
			The blog post you're looking for doesn't exist.
		</p>
		<a href="/blog" class="btn btn-primary">
			<ArrowLeft class="w-4 h-4 mr-2" />
			Back to Blog
		</a>
	</div>
{/if}
