<script lang="ts">
	import { Github, Mail, MapPin, Calendar, Code2 } from 'lucide-svelte';
	
	const stats = [
		{ label: 'Public Repos', value: '34' },
		{ label: 'Years Experience', value: '3+' },
		{ label: 'Companies', value: '4+' },
		{ label: 'Projects', value: '20+' }
	];
	
	const skillCategories = [
		{
			category: 'Languages',
			items: ['JavaScript/TypeScript', 'Go', 'Python', 'C++']
		},
		{
			category: 'Frontend',
			items: ['React/Next.js', 'Svelte/SvelteKit', 'React Native', 'TailwindCSS']
		},
		{
			category: 'Backend',
			items: ['Node.js', 'RESTful APIs', 'GraphQL', 'Microservices']
		},
		{
			category: 'Databases',
			items: ['PostgreSQL', 'MongoDB', 'Redis', 'Database Design']
		},
		{
			category: 'Infrastructure',
			items: ['Docker', 'CI/CD', 'Cloud Services', 'DevOps']
		},
		{
			category: 'Specializations',
			items: ['System Architecture', 'Payment Systems', 'Healthcare Interoperability', 'Concurrent Systems']
		}
	];

	const education = [
		{ name: 'CS50', provider: 'Harvard via edX', status: 'Completed' },
		{ name: 'Frontend, Backend & DSA', provider: 'FreeCodeCamp', status: 'Completed' },
		{ name: 'Web Development', provider: 'Scrimba', status: 'Completed' },
		{ name: 'Various Specializations', provider: 'YouTube/Self-Study', status: 'Ongoing' }
	];

	const experience = [
		{
			company: 'Geneline-X',
			role: 'Technical Lead',
			period: 'Aug 2025 - Present',
			responsibilities: [
				'Architected and deployed highly concurrent messaging systems handling real-time AI interactions at scale',
				'Designed and implemented end-to-end payment gateway infrastructure from ground up using Go and TypeScript',
				'Led DevOps strategy and infrastructure management across distributed microservices architecture',
				'Established technical mentorship program and training curriculum for engineering interns'
			]
		},
		{
			company: 'Oltra-Pay',
			role: 'Senior Full-Stack Engineer',
			period: 'Feb 2025 - Jun 2025',
			responsibilities: [
				'Architected and delivered production-grade fintech mobile application with robust payment infrastructure',
				'Engineered secure transaction processing systems adhering to financial compliance standards',
				'Built and maintained RESTful APIs serving mobile clients with optimized response times'
			]
		},
		{
			company: 'Lifeblood',
			role: 'Lead Backend Engineer',
			period: 'May 2024 - May 2025',
			type: 'Contract',
			responsibilities: [
				'Led architectural design and implementation of safe blood management platform serving healthcare facilities',
				'Engineered FHIR-compliant interoperability layer enabling seamless healthcare data exchange',
				'Developed DHIS2 integration pipelines for automated health data aggregation and reporting',
				'Designed and deployed cloud infrastructure with CI/CD pipelines ensuring 99.9% uptime',
				'Built real-time analytics dashboards processing complex healthcare metrics'
			]
		},
		{
			company: 'Freelance',
			role: 'Full-Stack Engineer',
			period: '2022 - 2024',
			responsibilities: [
				'Delivered end-to-end solutions for diverse clients across web and mobile platforms',
				'Provided technical consulting on system architecture and scalability strategies',
				'Developed custom applications adhering to strict confidentiality requirements'
			]
		},
		{
			company: 'Terra Devs',
			role: 'Contract Engineer',
			period: 'Contract',
			responsibilities: [
				'Engineered secure payment integration system for internal enterprise tooling',
				'Project details confidential under NDA'
			]
		}
	];
	
	const professionalProjects = [
		{
			name: 'Lifeblood',
			description: 'Enterprise healthcare platform for safe blood management with HL7 FHIR-compliant interoperability and DHIS2 integration for health data aggregation.',
			language: 'TypeScript/Node.js',
			url: '#',
			tags: ['Healthcare', 'FHIR', 'Enterprise']
		},
		{
			name: 'Geneline-X Payment Gateway',
			description: 'Production-grade payment gateway infrastructure built from scratch to handle secure transactions for AI-powered messaging platform.',
			language: 'Go/TypeScript',
			url: '#',
			tags: ['Fintech', 'Payment Gateway', 'Microservices']
		},
		{
			name: 'Oltra-Pay',
			description: 'Full-stack fintech mobile application with secure payment processing, transaction management, and compliance-ready architecture.',
			language: 'React Native',
			url: '#',
			tags: ['Fintech', 'Mobile', 'Payments']
		}
	];

	const personalProjects = [
		{
			name: 'Kode',
			description: 'Custom JavaScript runtime engine written in C++ from scratch. Implements ECMAScript specifications with custom VM, garbage collection, and native bindings.',
			language: 'C++',
			url: 'https://github.com/EmmanuelKeifala/kode',
			tags: ['Runtime', 'Systems Programming', 'Compilers'],
			status: 'Active Development'
		},
		{
			name: '3D Chemical Structures Visualizer',
			description: 'WebGL-based 3D molecular visualization platform for pharmacy education. Enables interactive exploration of drug chemical structures and molecular geometry.',
			language: 'JavaScript/WebGL',
			url: 'https://github.com/EmmanuelKeifala/chemical-3d-structures',
			tags: ['3D Graphics', 'Education', 'Chemistry']
		},
		{
			name: 'Triage AI',
			description: 'Intelligent patient triage system using conversational AI. Patients complete remote assessments, system performs medical priority classification based on symptom analysis.',
			language: 'TypeScript',
			url: 'https://github.com/EmmanuelKeifala/Triage',
			tags: ['AI/ML', 'Healthcare', 'NLP']
		},
		{
			name: 'COM-LMS',
			description: 'Full-stack learning management system for higher education. Facilitates peer-to-peer learning with video content delivery, note sharing, and progress tracking.',
			language: 'TypeScript',
			url: 'https://github.com/EmmanuelKeifala/LMS-CLIENT',
			tags: ['Education', 'Full-stack', 'Video Streaming']
		},
		{
			name: 'EarthWatch',
			description: 'Mobile civic tech platform for municipal waste management. Real-time garbage pile tracking and reporting system enabling optimized city council cleanup operations.',
			language: 'React Native',
			url: 'https://github.com/EmmanuelKeifala/EarthWatch',
			tags: ['Mobile', 'Civic Tech', 'Geolocation']
		},
		{
			name: 'Startup Public Directory',
			description: 'Comprehensive directory platform for Sierra Leone startup ecosystem. Aggregates company information, job openings, and investment opportunities in one searchable database.',
			language: 'TypeScript',
			url: 'https://github.com/EmmanuelKeifala/startup-pub-dir',
			tags: ['Directory', 'Community', 'Full-stack']
		},
		{
			name: 'FPL Agent',
			description: 'Autonomous AI agent for Fantasy Premier League. Implements rule-aware decision making, deadline management, and strategic player selection using machine learning.',
			language: 'Python',
			url: 'https://github.com/EmmanuelKeifala/fpl-agent',
			tags: ['AI/ML', 'Automation', 'Game Theory']
		},
		{
			name: 'Educational Simulation Suite',
			description: 'Collection of interactive physics and mathematics simulation engines. Provides visual animations to help students understand complex scientific concepts.',
			language: 'JavaScript',
			url: '#',
			tags: ['Education', '2D/3D Animation', 'Physics'],
			status: 'Active Development'
		}
	];
</script>

<svelte:head>
	<title>About - Emmanuel Keifala | Full-Stack Engineer</title>
	<meta name="description" content="Self-taught Full-Stack Engineer with 3+ years architecting production systems. Technical Lead specializing in distributed systems, payment infrastructure, and healthcare interoperability (FHIR/DHIS2). Led engineering teams at Geneline-X, Oltra-Pay, and Lifeblood." />
</svelte:head>

<div class="container max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 font-mono">
	<!-- Terminal Header -->
	<pre class="text-[#39d353] mb-6 sm:mb-8 text-xs sm:text-sm overflow-x-auto">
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
	<section class="border border-[#30363d] p-4 sm:p-6 mb-6 sm:mb-8 bg-[#0d1117]">
		<h1 class="text-xl sm:text-2xl font-bold text-[#39d353] mb-4">$ whoami</h1>
		<div class="space-y-3 text-[#8b949e] text-sm sm:text-base">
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
		
		<div class="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-[#30363d]">
			<p class="text-[#c9d1d9] leading-relaxed text-sm sm:text-base">
				Self-taught Full-Stack Engineer with 3+ years of professional experience architecting and delivering 
				production-grade systems. Specializes in distributed system design, payment infrastructure, healthcare 
				interoperability (FHIR/DHIS2), and high-concurrency applications. Proven track record leading technical 
				initiatives as Technical Lead and Senior Engineer across fintech and healthtech domains. Passionate about 
				building robust, scalable solutions that solve real-world problems.
			</p>
		</div>
	</section>
	
	<!-- GitHub Stats -->
	<section class="border border-[#30363d] p-4 sm:p-6 mb-6 sm:mb-8 bg-[#0d1117]">
		<h2 class="text-lg sm:text-xl font-bold text-[#39d353] mb-4">$ github --stats</h2>
		<div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
			{#each stats as stat}
				<div class="text-center p-3 sm:p-4 border border-[#30363d] bg-[#161b22]">
					<div class="text-2xl sm:text-3xl font-bold text-[#39d353] mb-2">
						{stat.value}
					</div>
					<div class="text-sm text-[#8b949e]">
						{stat.label}
					</div>
				</div>
			{/each}
		</div>
	</section>
	
	<!-- Education -->
	<section class="border border-[#30363d] p-4 sm:p-6 mb-6 sm:mb-8 bg-[#0d1117]">
		<h2 class="text-lg sm:text-xl font-bold text-[#39d353] mb-4">$ cat education.json</h2>
		<div class="space-y-3">
			{#each education as edu}
				<div class="border border-[#30363d] p-3 sm:p-4 bg-[#161b22]">
					<div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1 gap-2">
						<h3 class="text-[#58a6ff] font-semibold text-sm sm:text-base">{edu.name}</h3>
						<span class="text-xs px-2 py-1 border border-[#39d353] text-[#39d353]">{edu.status}</span>
					</div>
					<p class="text-[#8b949e] text-sm">{edu.provider}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- Experience -->
	<section class="border border-[#30363d] p-4 sm:p-6 mb-6 sm:mb-8 bg-[#0d1117]">
		<h2 class="text-lg sm:text-xl font-bold text-[#39d353] mb-4">$ git log --experience</h2>
		<div class="space-y-4 sm:space-y-6">
			{#each experience as exp}
				<div class="border-l-2 border-[#39d353] pl-3 sm:pl-4">
					<div class="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-1 sm:gap-2">
						<div>
							<h3 class="text-base sm:text-lg font-semibold text-[#58a6ff]">{exp.role}</h3>
							<p class="text-[#c9d1d9] text-sm sm:text-base">
								{exp.company}
								{#if exp.type}
									<span class="text-[#8b949e] text-sm">({exp.type})</span>
								{/if}
							</p>
						</div>
						<span class="text-xs sm:text-sm text-[#8b949e] whitespace-nowrap">{exp.period}</span>
					</div>
					<ul class="space-y-2 mt-2 sm:mt-3">
						{#each exp.responsibilities as responsibility}
							<li class="text-[#8b949e] text-sm flex gap-2">
								<span class="text-[#39d353]">-</span>
								<span>{responsibility}</span>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>

	<!-- Skills -->
	<section class="border border-[#30363d] p-4 sm:p-6 mb-6 sm:mb-8 bg-[#0d1117]">
		<h2 class="text-lg sm:text-xl font-bold text-[#39d353] mb-4">$ cat skills.json</h2>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
			{#each skillCategories as category}
				<div class="border border-[#30363d] p-3 sm:p-4 bg-[#161b22]">
					<h3 class="text-[#58a6ff] font-semibold mb-2 sm:mb-3 text-sm sm:text-base">{category.category}</h3>
					<div class="space-y-2">
						{#each category.items as skill}
							<div class="flex items-center gap-2 text-[#c9d1d9] text-sm">
								<span class="text-[#39d353]">-</span>
								<span>{skill}</span>
							</div>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</section>
	
	<!-- Professional Projects -->
	<section class="border border-[#30363d] p-4 sm:p-6 mb-6 sm:mb-8 bg-[#0d1117]">
		<h2 class="text-lg sm:text-xl font-bold text-[#39d353] mb-4">$ ls ~/professional-projects</h2>
		<div class="space-y-3 sm:space-y-4">
			{#each professionalProjects as project}
				<div class="block border border-[#30363d] p-3 sm:p-4 bg-[#161b22]">
					<div class="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-2">
						<div class="flex-1 w-full">
							<h3 class="text-base sm:text-lg font-semibold text-[#58a6ff]">
								{project.name}
							</h3>
							<div class="flex flex-wrap gap-1.5 sm:gap-2 mt-2">
								{#each project.tags as tag}
									<span class="text-xs px-2 py-1 border border-[#30363d] text-[#8b949e]">
										{tag}
									</span>
								{/each}
							</div>
						</div>
						<span class="text-xs px-2 py-1 border border-[#30363d] text-[#39d353]">
							{project.language}
						</span>
					</div>
					<p class="text-[#8b949e] text-sm mt-3">
						{project.description}
					</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- Personal Projects -->
	<section class="border border-[#30363d] p-4 sm:p-6 mb-6 sm:mb-8 bg-[#0d1117]">
		<h2 class="text-lg sm:text-xl font-bold text-[#39d353] mb-4">$ ls ~/personal-projects</h2>
		<div class="space-y-3 sm:space-y-4">
			{#each personalProjects as project}
				<a 
					href={project.url}
					target="_blank"
					class="block border border-[#30363d] p-3 sm:p-4 bg-[#161b22] hover:bg-[#1c2128] transition-colors group touch-manipulation"
					class:pointer-events-none={project.url === '#'}
				>
					<div class="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-2">
						<div class="flex-1 w-full">
							<div class="flex flex-wrap items-center gap-2">
								<h3 class="text-base sm:text-lg font-semibold text-[#58a6ff] group-hover:underline">
									{project.name}
								</h3>
								{#if project.status}
									<span class="text-xs px-2 py-1 bg-[#39d353] text-[#0d1117] font-semibold whitespace-nowrap">
										{project.status}
									</span>
								{/if}
							</div>
							<div class="flex flex-wrap gap-1.5 sm:gap-2 mt-2">
								{#each project.tags as tag}
									<span class="text-xs px-2 py-1 border border-[#30363d] text-[#8b949e]">
										{tag}
									</span>
								{/each}
							</div>
						</div>
						<span class="text-xs px-2 py-1 border border-[#30363d] text-[#39d353]">
							{project.language}
						</span>
					</div>
					<p class="text-[#8b949e] text-sm mt-3">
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
				View all repositories on GitHub
			</a>
		</div>
	</section>
	
	<!-- Contact -->
	<section class="border border-[#30363d] p-4 sm:p-6 bg-[#0d1117]">
		<h2 class="text-lg sm:text-xl font-bold text-[#39d353] mb-4">$ contact --methods</h2>
		<div class="space-y-3 sm:space-y-4">
			<a 
				href="mailto:emmanuelkeifala@gmail.com"
				class="block p-3 sm:p-4 border border-[#30363d] hover:bg-[#161b22] transition-colors touch-manipulation"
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
				class="block p-3 sm:p-4 border border-[#30363d] hover:bg-[#161b22] transition-colors touch-manipulation"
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
