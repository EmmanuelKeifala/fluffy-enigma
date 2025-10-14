<script lang="ts">
	import { Github, Mail, MapPin, Calendar, Code2 } from 'lucide-svelte';
	
	const stats = [
		{ label: 'Public Repos', value: '34' },
		{ label: 'Followers', value: '4' },
		{ label: 'Following', value: '4' },
		{ label: 'Years on GitHub', value: '6+' }
	];
	
	const skills = [
		'JavaScript/TypeScript',
		'React/Next.js',
		'Svelte/SvelteKit',
		'Node.js',
		'Python',
		'Git/GitHub',
		'Web Development',
		'Problem Solving'
	];
	
	const pinnedProjects = [
		{
			name: 'COM-LMS',
			description: 'This site is used to host uni notes along with youtube videos',
			language: 'TypeScript',
			url: 'https://github.com/EmmanuelKeifala/COM-LMS'
		},
		{
			name: 'startup-pub-dir',
			description: 'Start Up Public Directory',
			language: 'TypeScript',
			url: 'https://github.com/EmmanuelKeifala/startup-pub-dir'
		}
	];
</script>

<svelte:head>
	<title>About - emlogs</title>
	<meta name="description" content="Emmanuel Keifala - Passionate developer from Freetown, Sierra Leone. Creating scalable web applications with React and TypeScript." />
</svelte:head>

<div class="container max-w-4xl mx-auto px-4 py-8 font-mono">
	<!-- Terminal Header -->
	<pre class="text-[#39d353] mb-8">
{`
███████╗███╗   ███╗███╗   ███╗ █████╗ ███╗   ██╗██╗   ██╗███████╗██╗     
██╔════╝████╗ ████║████╗ ████║██╔══██╗████╗  ██║██║   ██║██╔════╝██║     
█████╗  ██╔████╔██║██╔████╔██║███████║██╔██╗ ██║██║   ██║█████╗  ██║     
██╔══╝  ██║╚██╔╝██║██║╚██╔╝██║██╔══██║██║╚██╗██║██║   ██║██╔══╝  ██║     
███████╗██║ ╚═╝ ██║██║ ╚═╝ ██║██║  ██║██║ ╚████║╚██████╔╝███████╗███████╗
╚══════╝╚═╝     ╚═╝╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝ ╚══════╝╚══════╝
`}
	</pre>
	
	<!-- Bio Section -->
	<section class="border border-[#30363d] p-6 mb-8 bg-[#0d1117]">
		<h1 class="text-2xl font-bold text-[#39d353] mb-4">$ whoami</h1>
		<div class="space-y-3 text-[#8b949e]">
			<p class="flex items-center gap-2">
				<span class="text-[#39d353]">►</span>
				<span class="text-[#58a6ff]">Name:</span> Emmanuel Keifala
			</p>
			<p class="flex items-center gap-2">
				<MapPin class="w-4 h-4 text-[#58a6ff]" />
				<span class="text-[#58a6ff]">Location:</span> Freetown, Sierra Leone
			</p>
			<p class="flex items-center gap-2">
				<Calendar class="w-4 h-4 text-[#58a6ff]" />
				<span class="text-[#58a6ff]">Member since:</span> September 2019
			</p>
			<p class="flex items-center gap-2">
				<Mail class="w-4 h-4 text-[#58a6ff]" />
				<span class="text-[#58a6ff]">Email:</span> 
				<a href="mailto:emmanuelkeifala@gmail.com" class="text-[#58a6ff] hover:underline">
					emmanuelkeifala@gmail.com
				</a>
			</p>
			<p class="flex items-center gap-2">
				<Github class="w-4 h-4 text-[#58a6ff]" />
				<span class="text-[#58a6ff]">GitHub:</span> 
				<a href="https://github.com/EmmanuelKeifala" target="_blank" class="text-[#58a6ff] hover:underline">
					@EmmanuelKeifala
				</a>
			</p>
		</div>
		
		<div class="mt-6 pt-6 border-t border-[#30363d]">
			<p class="text-[#c9d1d9] leading-relaxed">
				Passionate developer with expertise in creating scalable web applications. 
				Proficient in various languages and frameworks, including React. 
				Enthusiastic about problem-solving and staying updated on the latest technologies.
			</p>
		</div>
	</section>
	
	<!-- GitHub Stats -->
	<section class="border border-[#30363d] p-6 mb-8 bg-[#0d1117]">
		<h2 class="text-xl font-bold text-[#39d353] mb-4">$ github --stats</h2>
		<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
			{#each stats as stat}
				<div class="text-center p-4 border border-[#30363d] bg-[#161b22]">
					<div class="text-3xl font-bold text-[#39d353] mb-2">
						{stat.value}
					</div>
					<div class="text-sm text-[#8b949e]">
						{stat.label}
					</div>
				</div>
			{/each}
		</div>
	</section>
	
	<!-- Skills -->
	<section class="border border-[#30363d] p-6 mb-8 bg-[#0d1117]">
		<h2 class="text-xl font-bold text-[#39d353] mb-4">$ cat skills.txt</h2>
		<div class="grid grid-cols-2 gap-3">
			{#each skills as skill}
				<div class="flex items-center gap-2 text-[#c9d1d9]">
					<span class="text-[#39d353]">✓</span>
					<span>{skill}</span>
				</div>
			{/each}
		</div>
	</section>
	
	<!-- Pinned Projects -->
	<section class="border border-[#30363d] p-6 mb-8 bg-[#0d1117]">
		<h2 class="text-xl font-bold text-[#39d353] mb-4">$ ls ~/pinned-repos</h2>
		<div class="space-y-4">
			{#each pinnedProjects as project}
				<a 
					href={project.url} 
					target="_blank"
					class="block border border-[#30363d] p-4 hover:bg-[#161b22] transition-colors group"
				>
					<div class="flex items-start justify-between mb-2">
						<h3 class="text-lg font-semibold text-[#58a6ff] group-hover:underline">
							{project.name}
						</h3>
						<span class="text-xs px-2 py-1 border border-[#30363d] text-[#39d353]">
							{project.language}
						</span>
					</div>
					<p class="text-[#8b949e] text-sm">
						{project.description}
					</p>
				</a>
			{/each}
		</div>
		<div class="mt-4 pt-4 border-t border-[#30363d]">
			<a 
				href="https://github.com/EmmanuelKeifala?tab=repositories" 
				target="_blank"
				class="text-[#58a6ff] hover:underline flex items-center gap-2"
			>
				<Code2 class="w-4 h-4" />
				View all 34 repositories →
			</a>
		</div>
	</section>
	
	<!-- Contact -->
	<section class="border border-[#30363d] p-6 bg-[#0d1117]">
		<h2 class="text-xl font-bold text-[#39d353] mb-4">$ contact --methods</h2>
		<div class="space-y-4">
			<a 
				href="mailto:emmanuelkeifala@gmail.com"
				class="block p-4 border border-[#30363d] hover:bg-[#161b22] transition-colors"
			>
				<div class="flex items-center gap-3">
					<Mail class="w-5 h-5 text-[#58a6ff]" />
					<div>
						<div class="text-[#58a6ff] font-semibold">Email</div>
						<div class="text-[#8b949e] text-sm">emmanuelkeifala@gmail.com</div>
					</div>
				</div>
			</a>
			<a 
				href="https://github.com/EmmanuelKeifala"
				target="_blank"
				class="block p-4 border border-[#30363d] hover:bg-[#161b22] transition-colors"
			>
				<div class="flex items-center gap-3">
					<Github class="w-5 h-5 text-[#58a6ff]" />
					<div>
						<div class="text-[#58a6ff] font-semibold">GitHub</div>
						<div class="text-[#8b949e] text-sm">@EmmanuelKeifala</div>
					</div>
				</div>
			</a>
		</div>
	</section>
</div>
