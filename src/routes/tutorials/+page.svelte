<script lang="ts">
	import { Search, Filter, BookOpen, Clock, Users, Star, Github, ExternalLink } from 'lucide-svelte';
	import TutorialCard from '$lib/components/TutorialCard.svelte';
	import type { PageData } from './$types';
	
	export let data: PageData;
	
	$: allTutorials = data.tutorials || [];
	
	let searchQuery = '';
	let selectedDifficulty = '';
	let selectedTag = '';
	let sortBy = 'newest';
	
	$: allTags = [...new Set(allTutorials.flatMap(t => t.tags))].sort();
	
	$: filteredTutorials = allTutorials
		.filter(tutorial => {
			const matchesSearch = searchQuery === '' || 
				tutorial.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
				tutorial.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
				tutorial.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
			
			const matchesDifficulty = selectedDifficulty === '' || tutorial.difficulty === selectedDifficulty;
			const matchesTag = selectedTag === '' || tutorial.tags.includes(selectedTag);
			
			return matchesSearch && matchesDifficulty && matchesTag;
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
	<title>Tutorials - DevLogs</title>
	<meta name="description" content="Comprehensive programming tutorials and courses. Learn web development, programming languages, and modern development practices." />
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
	<!-- Header -->
	<div class="text-center mb-12">
		<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
			Tutorials
		</h1>
		<p class="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
			Comprehensive step-by-step tutorials with code examples and hands-on projects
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
						placeholder="Search tutorials..."
						class="pl-10 pr-4 py-3 w-full text-sm bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
					/>
				</div>
			</div>
			
			<!-- Difficulty Filter -->
			<div class="lg:w-48">
				<select
					bind:value={selectedDifficulty}
					class="w-full px-4 py-3 text-sm bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
				>
					<option value="">All Levels</option>
					<option value="beginner">Beginner</option>
					<option value="intermediate">Intermediate</option>
					<option value="advanced">Advanced</option>
				</select>
			</div>
			
			<!-- Tag Filter -->
			<div class="lg:w-48">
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
			Showing {filteredTutorials.length} of {allTutorials.length} tutorials
		</p>
	</div>
	
	<!-- Tutorials Grid -->
	{#if filteredTutorials.length > 0}
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{#each filteredTutorials as tutorial}
				<TutorialCard {tutorial} />
			{/each}
		</div>
	{:else}
		<div class="text-center py-12">
			<div class="text-gray-400 dark:text-gray-500 mb-4">
				<Search class="w-16 h-16 mx-auto mb-4" />
			</div>
			<h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
				No tutorials found
			</h3>
			<p class="text-gray-600 dark:text-gray-400 mb-6">
				Try adjusting your search criteria or browse all tutorials.
			</p>
			<button
				on:click={() => {
					searchQuery = '';
					selectedDifficulty = '';
					selectedTag = '';
				}}
				class="btn btn-primary"
			>
				Clear Filters
			</button>
		</div>
	{/if}
	
	<!-- CTA Section -->
	<div class="mt-20 text-center bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-12">
		<BookOpen class="w-16 h-16 text-blue-600 dark:text-blue-400 mx-auto mb-6" />
		<h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
			Want More Tutorials?
		</h2>
		<p class="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
			Subscribe to our newsletter to get notified when we release new tutorials and courses.
		</p>
		<form class="max-w-md mx-auto flex space-x-4">
			<input
				type="email"
				placeholder="Enter your email"
				class="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
				required
			/>
			<button
				type="submit"
				class="btn btn-primary px-6 py-3"
			>
				Subscribe
			</button>
		</form>
	</div>
</div>
