<script lang="ts">
	import { Calendar, Clock, User, ArrowRight } from 'lucide-svelte';
	
	interface BlogPost {
		id: number | string;
		title: string;
		excerpt: string;
		author: string;
		publishedAt: string;
		readTime: string;
		tags: string[];
		image?: string | null;
		featured?: boolean;
	}
	
	interface Props {
		post: BlogPost;
		featured?: boolean;
	}
	
	let { post, featured = false }: Props = $props();
	
	function formatDate(dateString: string): string {
		const date = new Date(dateString);
		return date.toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}
</script>

<article class="card group cursor-pointer" class:featured>
	<a href="/blog/{post.id}" class="block">
		{#if post.image}
			<div class="relative overflow-hidden rounded-lg mb-6" class:mb-8={featured}>
				<img
					src={post.image}
					alt={post.title}
					class="w-full object-cover transition-transform duration-300 group-hover:scale-105"
					class:h-48={!featured}
					class:h-64={featured}
					loading="lazy"
				/>
				<div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
			</div>
		{/if}
		
		<!-- Tags -->
		<div class="flex flex-wrap gap-2 mb-4">
			{#each post.tags.slice(0, 3) as tag}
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
			{post.title}
		</h3>
		
		<!-- Excerpt -->
		<p class="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3"
			class:text-lg={featured}
			class:text-base={!featured}
		>
			{post.excerpt}
		</p>
		
		<!-- Meta Information -->
		<div class="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
			<div class="flex items-center space-x-4">
				<div class="flex items-center space-x-1">
					<User class="w-4 h-4" />
					<span>{post.author}</span>
				</div>
				<div class="flex items-center space-x-1">
					<Calendar class="w-4 h-4" />
					<span>{formatDate(post.publishedAt)}</span>
				</div>
				<div class="flex items-center space-x-1">
					<Clock class="w-4 h-4" />
					<span>{post.readTime}</span>
				</div>
			</div>
			
			{#if featured}
				<div class="flex items-center space-x-1 text-blue-600 dark:text-blue-400 font-medium group-hover:translate-x-1 transition-transform">
					<span>Read More</span>
					<ArrowRight class="w-4 h-4" />
				</div>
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
