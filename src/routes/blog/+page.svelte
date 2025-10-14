<script lang="ts">
	import { Search, Filter, Calendar, Clock, User } from 'lucide-svelte';
	import BlogCard from '$lib/components/BlogCard.svelte';
	import type { PageData } from './$types';
	
	export let data: PageData;
	
	// Use posts from database, fallback to empty array
	$: allPosts = data.posts || [];
	
	let searchQuery = '';
	let selectedTag = '';
	let sortBy = 'newest';
	
	// Get unique tags
	$: allTags = [...new Set(allPosts.flatMap(post => post.tags))].sort();
	
	// Filter and sort posts
	$: filteredPosts = allPosts
		.filter(post => {
			const matchesSearch = searchQuery === '' || 
				post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
				post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
				post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
			
			const matchesTag = selectedTag === '' || post.tags.includes(selectedTag);
			
			return matchesSearch && matchesTag;
		})
		.sort((a, b) => {
			if (sortBy === 'newest') {
				return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
			} else if (sortBy === 'oldest') {
				return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
			} else if (sortBy === 'title') {
				return a.title.localeCompare(b.title);
			}
			return 0;
		});
</script>

<svelte:head>
	<title>Blog - emlogs</title>
	<meta name="description" content="Browse all our developer tutorials, guides, and insights. Learn modern web development, programming best practices, and stay updated with tech trends." />
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
	<!-- Header -->
	<div class="text-center mb-12">
		<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
			Blog Posts
		</h1>
		<p class="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
			Discover tutorials, guides, and insights on modern web development
		</p>
	</div>
	
	<!-- Filters -->
	<div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
		<div class="flex flex-col lg:flex-row gap-4">
			<!-- Search -->
			<div class="flex-1">
				<div class="relative">
					<Search class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
					<input
						type="text"
						bind:value={searchQuery}
						placeholder="Search posts..."
						class="pl-10 pr-4 py-3 w-full text-sm bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
					/>
				</div>
			</div>
			
			<!-- Tag Filter -->
			<div class="lg:w-64">
				<select
					bind:value={selectedTag}
					class="w-full px-4 py-3 text-sm bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
				>
					<option value="">All Tags</option>
					{#each allTags as tag}
						<option value={tag}>{tag}</option>
					{/each}
				</select>
			</div>
			
			<!-- Sort -->
			<div class="lg:w-48">
				<select
					bind:value={sortBy}
					class="w-full px-4 py-3 text-sm bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
				>
					<option value="newest">Newest First</option>
					<option value="oldest">Oldest First</option>
					<option value="title">By Title</option>
				</select>
			</div>
		</div>
	</div>
	
	<!-- Results Count -->
	<div class="mb-8">
		<p class="text-gray-600 dark:text-gray-400">
			Showing {filteredPosts.length} of {allPosts.length} posts
		</p>
	</div>
	
	<!-- Posts Grid -->
	{#if filteredPosts.length > 0}
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{#each filteredPosts as post}
				<BlogCard {post} />
			{/each}
		</div>
	{:else}
		<div class="text-center py-12">
			<div class="text-gray-400 dark:text-gray-500 mb-4">
				<Search class="w-16 h-16 mx-auto mb-4" />
			</div>
			<h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
				No posts found
			</h3>
			<p class="text-gray-600 dark:text-gray-400 mb-6">
				Try adjusting your search criteria or browse all posts.
			</p>
			<button
				on:click={() => {
					searchQuery = '';
					selectedTag = '';
				}}
				class="btn btn-primary"
			>
				Clear Filters
			</button>
		</div>
	{/if}
</div>
