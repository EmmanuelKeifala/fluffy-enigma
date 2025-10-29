<script lang="ts">
	import { page } from '$app/stores';
	import { Calendar, Clock, User, ArrowLeft, Share2, Bookmark, Heart, Github, ExternalLink, BookOpen, CheckCircle } from 'lucide-svelte';
	import { onMount } from 'svelte';
	import type { PageData } from './$types';
	
	let { data } = $props<{ data: PageData }>();
	
	let tutorial = $derived(data.tutorial);
	let relatedTutorials = $derived(data.relatedTutorials || []);
	
	let isBookmarked = $state(false);
	let isLiked = $state(false);
	let likes = $state(0);
	
	onMount(() => {
		if (!tutorial) return;
		
		likes = tutorial.likes || 0;
		
		const userLiked = localStorage.getItem(`liked_tutorial_${tutorial.slug || tutorial.id}`);
		isLiked = userLiked === 'true';
		
		const bookmarks = JSON.parse(localStorage.getItem('tutorial_bookmarks') || '[]');
		isBookmarked = bookmarks.some((b: any) => b.id === tutorial.id);
	});
	
	function toggleBookmark() {
		if (!tutorial) return;
		
		const bookmarks = JSON.parse(localStorage.getItem('tutorial_bookmarks') || '[]');
		
		if (isBookmarked) {
			const filtered = bookmarks.filter((b: any) => b.id !== tutorial.id);
			localStorage.setItem('tutorial_bookmarks', JSON.stringify(filtered));
			isBookmarked = false;
			alert('Bookmark removed');
		} else {
			const bookmark = {
				id: tutorial.id,
				title: tutorial.title,
				excerpt: tutorial.excerpt,
				url: window.location.href,
				date: new Date().toISOString()
			};
			bookmarks.push(bookmark);
			localStorage.setItem('tutorial_bookmarks', JSON.stringify(bookmarks));
			isBookmarked = true;
			alert('Tutorial bookmarked');
		}
	}
	
	async function toggleLike() {
		if (!tutorial) return;
		
		const wasLiked = isLiked;
		isLiked = !isLiked;
		
		try {
			const method = isLiked ? 'POST' : 'DELETE';
			const response = await fetch(`/api/tutorials/${tutorial.slug || tutorial.id}/like`, { method });
			
			if (response.ok) {
				const data = await response.json();
				likes = data.likes;
				localStorage.setItem(`liked_tutorial_${tutorial.slug || tutorial.id}`, isLiked.toString());
			} else {
				isLiked = wasLiked;
				alert('Failed to update like. Please try again.');
			}
		} catch (error) {
			isLiked = wasLiked;
			alert('Failed to update like. Please try again.');
		}
	}
	
	async function sharePost() {
		if (!tutorial) return;
		
		try {
			if (navigator.share) {
				await navigator.share({
					title: tutorial.title,
					text: tutorial.excerpt,
					url: window.location.href
				});
			} else {
				await navigator.clipboard.writeText(window.location.href);
				alert('Link copied to clipboard');
			}
		} catch (error) {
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
	
	function getDifficultyColor(difficulty: string): string {
		const level = difficulty.toLowerCase();
		switch (level) {
			case 'beginner':
				return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
			case 'intermediate':
				return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
			case 'advanced':
				return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
			default:
				return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
		}
	}
</script>

<svelte:head>
	{#if tutorial}
		<title>{tutorial.title} - emlogs</title>
		<meta name="description" content={tutorial.excerpt} />
		<meta property="og:title" content={tutorial.title} />
		<meta property="og:description" content={tutorial.excerpt} />
		<meta property="og:image" content={tutorial.image} />
		<meta property="og:type" content="article" />
		<meta name="twitter:card" content="summary_large_image" />
	{/if}
</svelte:head>

{#if tutorial}
	<article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
		<!-- Back Button -->
		<div class="mb-8">
			<a 
				href="/tutorials" 
				class="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
			>
				<ArrowLeft class="w-4 h-4 mr-2" />
				Back to Tutorials
			</a>
		</div>
		
		<!-- Header -->
		<header class="mb-12">
			<!-- Tags & Difficulty -->
			<div class="flex flex-wrap items-center gap-2 mb-6">
				<span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium {getDifficultyColor(tutorial.difficulty)}">
					{tutorial.difficulty.charAt(0).toUpperCase() + tutorial.difficulty.slice(1)}
				</span>
				{#each tutorial.tags as tag}
					<span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
						{tag}
					</span>
				{/each}
			</div>
			
			<!-- Title -->
			<h1 class="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
				{tutorial.title}
			</h1>
			
			<!-- Excerpt -->
			<p class="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
				{tutorial.excerpt}
			</p>
			
			<!-- Meta Info -->
			<div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 border-b border-gray-200 dark:border-gray-700">
				<div class="flex items-center space-x-6 text-gray-500 dark:text-gray-400">
					<div class="flex items-center space-x-2">
						<User class="w-5 h-5" />
						<span class="font-medium">{tutorial.author}</span>
					</div>
					<div class="flex items-center space-x-2">
						<Calendar class="w-5 h-5" />
						<span>{formatDate(tutorial.publishedAt)}</span>
					</div>
					<div class="flex items-center space-x-2">
						<Clock class="w-5 h-5" />
						<span>{tutorial.readTime}</span>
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
		
		<!-- Prerequisites -->
		{#if tutorial.prerequisites && tutorial.prerequisites.length > 0}
			<div class="mb-8 p-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
				<h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
					<BookOpen class="w-5 h-5 mr-2" />
					Prerequisites
				</h3>
				<ul class="space-y-2">
					{#each tutorial.prerequisites as prereq}
						<li class="flex items-start">
							<CheckCircle class="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2 mt-0.5 flex-shrink-0" />
							<span class="text-gray-700 dark:text-gray-300">{prereq}</span>
						</li>
					{/each}
				</ul>
			</div>
		{/if}
		
		<!-- Links -->
		<div class="flex items-center space-x-4 mb-8">
			{#if tutorial.githubRepo}
				<a 
					href={tutorial.githubRepo}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center space-x-2 px-4 py-2 bg-gray-900 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors"
				>
					<Github class="w-5 h-5" />
					<span>View Code</span>
				</a>
			{/if}
			{#if tutorial.demoUrl}
				<a 
					href={tutorial.demoUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
				>
					<ExternalLink class="w-5 h-5" />
					<span>Live Demo</span>
				</a>
			{/if}
		</div>
		
		<!-- Featured Image -->
		{#if tutorial.image}
			<div class="mb-12">
				<img
					src={tutorial.image}
					alt={tutorial.title}
					class="w-full h-64 lg:h-96 object-cover rounded-xl shadow-lg"
				/>
			</div>
		{/if}
		
		<!-- Content -->
		<div class="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl prose-h4:text-xl prose-p:leading-relaxed prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 dark:prose-strong:text-white prose-code:bg-gray-100 dark:prose-code:bg-gray-800 prose-code:text-gray-800 dark:prose-code:text-gray-200 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-pre:bg-gray-900 dark:prose-pre:bg-black prose-pre:border prose-pre:border-gray-700 prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50 dark:prose-blockquote:bg-blue-900/20 prose-blockquote:px-4 prose-blockquote:py-2 prose-ul:list-disc prose-ol:list-decimal prose-li:marker:text-blue-600 dark:prose-li:marker:text-blue-400 prose-table:border-collapse prose-th:bg-gray-100 dark:prose-th:bg-gray-800 prose-th:border dark:prose-th:border-gray-700 prose-td:border dark:prose-td:border-gray-700 prose-img:rounded-lg prose-img:shadow-lg prose-hr:border-gray-300 dark:prose-hr:border-gray-700">
			{@html tutorial.content}
		</div>
		
		<!-- Footer -->
		<footer class="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
			<div class="flex items-center justify-between">
				<div class="flex items-center space-x-4">
					<div class="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
						<User class="w-6 h-6 text-blue-600 dark:text-blue-400" />
					</div>
					<div>
						<h3 class="font-semibold text-gray-900 dark:text-white">{tutorial.author}</h3>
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
						Share Tutorial
					</button>
				</div>
			</div>
		</footer>
	</article>
{:else}
	<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
		<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
			Tutorial Not Found
		</h1>
		<p class="text-xl text-gray-600 dark:text-gray-400 mb-8">
			The tutorial you're looking for doesn't exist.
		</p>
		<a href="/tutorials" class="btn btn-primary">
			<ArrowLeft class="w-4 h-4 mr-2" />
			Back to Tutorials
		</a>
	</div>
{/if}
