<script lang="ts">
	import { ArrowRight, Code, BookOpen, Users, Zap } from 'lucide-svelte';
	
	const features = [
		{
			icon: Code,
			title: 'Code Tutorials',
			description: 'Step-by-step coding guides and best practices'
		},
		{
			icon: BookOpen,
			title: 'In-depth Articles',
			description: 'Comprehensive guides on modern development'
		},
		{
			icon: Users,
			title: 'Community Driven',
			description: 'Learn from experienced developers worldwide'
		},
		{
			icon: Zap,
			title: 'Latest Tech',
			description: 'Stay updated with cutting-edge technologies'
		}
	];
</script>

<section class="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
	<!-- Background Pattern -->
	<div class="absolute inset-0 opacity-10">
		<div class="absolute inset-0" style="background-image: radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.3) 1px, transparent 0); background-size: 20px 20px;"></div>
	</div>
	
	<div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
		<div class="text-center">
			<!-- Main Heading -->
			<h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
				<span class="block">Developer</span>
				<span class="block gradient-text">Logs & Insights</span>
			</h1>
			
			<!-- Subtitle -->
			<p class="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
				Your source for modern web development tutorials, programming best practices, and tech industry insights.
			</p>
			
			<!-- CTA Buttons -->
			<div class="flex flex-col sm:flex-row gap-4 justify-center mb-16">
				<a 
					href="/blog" 
					class="btn btn-primary text-lg px-8 py-4"
				>
					Explore Articles
					<ArrowRight class="w-5 h-5" />
				</a>
				<a 
					href="/tutorials" 
					class="btn btn-secondary text-lg px-8 py-4"
				>
					View Tutorials
				</a>
			</div>
			
			<!-- Stats -->
			<div class="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
				<div class="text-center">
					<div class="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">50+</div>
					<div class="text-gray-600 dark:text-gray-400">Articles</div>
				</div>
				<div class="text-center">
					<div class="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">25+</div>
					<div class="text-gray-600 dark:text-gray-400">Tutorials</div>
				</div>
				<div class="text-center">
					<div class="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">10k+</div>
					<div class="text-gray-600 dark:text-gray-400">Readers</div>
				</div>
				<div class="text-center">
					<div class="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">5+</div>
					<div class="text-gray-600 dark:text-gray-400">Years</div>
				</div>
			</div>
		</div>
		
		<!-- Features Grid -->
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
			{#each features as feature}
				<div class="text-center p-6 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300">
					<div class="inline-flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg mb-4">
						<svelte:component this={feature.icon} class="w-6 h-6 text-blue-600 dark:text-blue-400" />
					</div>
					<h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
						{feature.title}
					</h3>
					<p class="text-gray-600 dark:text-gray-400 text-sm">
						{feature.description}
					</p>
				</div>
			{/each}
		</div>
	</div>
	
	<!-- Bottom Wave -->
	<div class="absolute bottom-0 left-0 right-0">
		<svg class="w-full h-20 text-white dark:text-gray-900" fill="currentColor" viewBox="0 0 1200 120" preserveAspectRatio="none">
			<path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
		</svg>
	</div>
</section>
