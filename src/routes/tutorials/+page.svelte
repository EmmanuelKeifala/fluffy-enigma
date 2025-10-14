<script lang="ts">
	import { BookOpen, Clock, Users, Star } from 'lucide-svelte';
	
	const tutorials = [
		{
			id: 1,
			title: "Complete Svelte Tutorial Series",
			description: "Learn Svelte from basics to advanced concepts with hands-on projects",
			duration: "6 hours",
			level: "Beginner to Advanced",
			students: 1250,
			rating: 4.8,
			image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop",
			tags: ["Svelte", "JavaScript", "Frontend"]
		},
		{
			id: 2,
			title: "TypeScript Mastery Course",
			description: "Master TypeScript for building scalable applications",
			duration: "8 hours",
			level: "Intermediate",
			students: 890,
			rating: 4.9,
			image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=250&fit=crop",
			tags: ["TypeScript", "JavaScript", "Programming"]
		},
		{
			id: 3,
			title: "Modern CSS Layouts",
			description: "CSS Grid, Flexbox, and modern layout techniques",
			duration: "4 hours",
			level: "Beginner",
			students: 2100,
			rating: 4.7,
			image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop",
			tags: ["CSS", "Layout", "Design"]
		},
		{
			id: 4,
			title: "API Development with Node.js",
			description: "Build robust REST APIs with Node.js and Express",
			duration: "10 hours",
			level: "Intermediate",
			students: 750,
			rating: 4.6,
			image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop",
			tags: ["Node.js", "API", "Backend"]
		},
		{
			id: 5,
			title: "React Fundamentals",
			description: "Learn React from scratch with practical examples",
			duration: "7 hours",
			level: "Beginner",
			students: 1800,
			rating: 4.8,
			image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
			tags: ["React", "JavaScript", "Frontend"]
		},
		{
			id: 6,
			title: "Database Design & Optimization",
			description: "Design efficient databases and optimize performance",
			duration: "5 hours",
			level: "Advanced",
			students: 420,
			rating: 4.9,
			image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=250&fit=crop",
			tags: ["Database", "SQL", "Performance"]
		}
	];
	
	function getLevelColor(level: string): string {
		switch (level) {
			case 'Beginner': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
			case 'Intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
			case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
			default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
		}
	}
</script>

<svelte:head>
	<title>Tutorials - DevLogs</title>
	<meta name="description" content="Comprehensive programming tutorials and courses. Learn web development, programming languages, and modern development practices." />
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
	<!-- Header -->
	<div class="text-center mb-16">
		<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
			Tutorials & Courses
		</h1>
		<p class="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
			Comprehensive step-by-step tutorials to help you master modern web development technologies and best practices.
		</p>
	</div>
	
	<!-- Stats -->
	<div class="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
		<div class="text-center">
			<div class="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">25+</div>
			<div class="text-gray-600 dark:text-gray-400">Tutorials</div>
		</div>
		<div class="text-center">
			<div class="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">50+</div>
			<div class="text-gray-600 dark:text-gray-400">Hours Content</div>
		</div>
		<div class="text-center">
			<div class="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">8k+</div>
			<div class="text-gray-600 dark:text-gray-400">Students</div>
		</div>
		<div class="text-center">
			<div class="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">4.8</div>
			<div class="text-gray-600 dark:text-gray-400">Avg Rating</div>
		</div>
	</div>
	
	<!-- Tutorials Grid -->
	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
		{#each tutorials as tutorial}
			<div class="card group cursor-pointer">
				<a href="/tutorials/{tutorial.id}" class="block">
					<!-- Image -->
					<div class="relative overflow-hidden rounded-lg mb-6">
						<img
							src={tutorial.image}
							alt={tutorial.title}
							class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
							loading="lazy"
						/>
						<div class="absolute top-4 left-4">
							<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium {getLevelColor(tutorial.level)}">
								{tutorial.level}
							</span>
						</div>
					</div>
					
					<!-- Content -->
					<div class="space-y-4">
						<!-- Tags -->
						<div class="flex flex-wrap gap-2">
							{#each tutorial.tags.slice(0, 3) as tag}
								<span class="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
									{tag}
								</span>
							{/each}
						</div>
						
						<!-- Title -->
						<h3 class="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
							{tutorial.title}
						</h3>
						
						<!-- Description -->
						<p class="text-gray-600 dark:text-gray-400 line-clamp-2">
							{tutorial.description}
						</p>
						
						<!-- Meta Info -->
						<div class="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
							<div class="flex items-center space-x-4">
								<div class="flex items-center space-x-1">
									<Clock class="w-4 h-4" />
									<span>{tutorial.duration}</span>
								</div>
								<div class="flex items-center space-x-1">
									<Users class="w-4 h-4" />
									<span>{tutorial.students.toLocaleString()}</span>
								</div>
							</div>
							
							<div class="flex items-center space-x-1">
								<Star class="w-4 h-4 text-yellow-400 fill-current" />
								<span class="font-medium">{tutorial.rating}</span>
							</div>
						</div>
					</div>
				</a>
			</div>
		{/each}
	</div>
	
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

<style>
	.line-clamp-2 {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
</style>
