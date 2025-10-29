<script lang="ts">
	import { Calendar, Clock, User, ArrowRight, Github, ExternalLink } from 'lucide-svelte';
	
	interface Tutorial {
		id: number | string;
		title: string;
		excerpt: string;
		author: string;
		publishedAt: string;
		readTime: string;
		tags: string[];
		image?: string | null;
		featured?: boolean;
		difficulty: string;
		prerequisites?: string[];
		topics: string[];
		githubRepo?: string | null;
		demoUrl?: string | null;
	}
	
	interface Props {
		tutorial: Tutorial;
		featured?: boolean;
	}
	
	let { tutorial, featured = false }: Props = $props();
	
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

<article class="card group cursor-pointer" class:featured>
	<a href="/tutorials/{tutorial.id}" class="block">
		{#if tutorial.image}
			<div class="relative overflow-hidden rounded-lg mb-6" class:mb-8={featured}>
				<img
					src={tutorial.image}
					alt={tutorial.title}
					class="w-full object-cover transition-transform duration-300 group-hover:scale-105"
					class:h-48={!featured}
					class:h-64={featured}
					loading="lazy"
				/>
				<div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
				
				<!-- Difficulty Badge -->
				<div class="absolute top-4 left-4">
					<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium {getDifficultyColor(tutorial.difficulty)}">
						{tutorial.difficulty.charAt(0).toUpperCase() + tutorial.difficulty.slice(1)}
					</span>
				</div>
			</div>
		{/if}
		
		<!-- Tags -->
		<div class="flex flex-wrap gap-2 mb-4">
			{#each tutorial.tags.slice(0, 3) as tag}
				<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
					{tag}
				</span>
			{/each}
		</div>
		
		<!-- Title -->
		<h3 class="font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2"
			class:text-2xl={featured}
			class:text-xl={!featured}
		>
			{tutorial.title}
		</h3>
		
		<!-- Excerpt -->
		<p class="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3"
			class:text-lg={featured}
			class:text-base={!featured}
		>
			{tutorial.excerpt}
		</p>
		
		<!-- Meta Information -->
		<div class="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
			<div class="flex items-center space-x-4">
				<div class="flex items-center space-x-1">
					<User class="w-4 h-4" />
					<span>{tutorial.author}</span>
				</div>
				<div class="flex items-center space-x-1">
					<Clock class="w-4 h-4" />
					<span>{tutorial.readTime}</span>
				</div>
			</div>
		</div>
		
		<!-- Links -->
		<div class="flex items-center space-x-2">
			{#if tutorial.githubRepo}
				<span class="inline-flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
					<Github class="w-3 h-3" />
					<span>Code</span>
				</span>
			{/if}
			{#if tutorial.demoUrl}
				<span class="inline-flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
					<ExternalLink class="w-3 h-3" />
					<span>Demo</span>
				</span>
			{/if}
		</div>
	</a>
</article>

<style>
	.featured {
		@apply lg:col-span-2;
	}
	
	.line-clamp-2 {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	
	.line-clamp-3 {
		display: -webkit-box;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
</style>
