<script lang="ts">
	import { onMount } from 'svelte';
	import { Calendar, Clock } from 'lucide-svelte';
	import type { PageData } from './$types';
	
	export let data: PageData;
	
	// Terminal state
	let terminalInput = '';
	let terminalHistory: Array<{input: string, output: string, timestamp: Date, directory: string}> = [];
	let terminalRef: HTMLDivElement;
	let inputRef: HTMLInputElement;
	let currentDirectory = '~'; // Track current virtual directory
	
	// Tab completion state
	let tabCompletionOptions: string[] = [];
	let tabCompletionIndex = 0;
	
	// Featured projects
	const featuredProjects = [
		{
			name: 'Kode',
			description: 'JavaScript runtime written in C++ from scratch',
			url: 'https://github.com/EmmanuelKeifala/kode',
			language: 'C++',
			tags: ['Runtime', 'Systems'],
			status: 'Active'
		},
		{
			name: 'Geneline-X',
			description: 'Custom payment gateway for AI messaging platform',
			url: '#',
			language: 'Go/TS',
			tags: ['Fintech', 'Microservices']
		},
		{
			name: 'Lifeblood',
			description: 'Healthcare platform with FHIR interoperability',
			url: '#',
			language: 'TypeScript',
			tags: ['Healthcare', 'FHIR']
		},
		{
			name: 'Triage',
			description: 'AI-powered hospital patient triage system',
			url: 'https://github.com/EmmanuelKeifala/Triage',
			language: 'TypeScript',
			tags: ['AI', 'Healthcare']
		},
		{
			name: '3D Chemical Structures',
			description: 'Interactive molecular visualization tool',
			url: 'https://github.com/EmmanuelKeifala/chemical-3d-structures',
			language: 'JavaScript',
			tags: ['3D', 'Education']
		},
		{
			name: 'EarthWatch',
			description: 'Civic tech app for waste management tracking',
			url: 'https://github.com/EmmanuelKeifala/EarthWatch',
			language: 'React Native',
			tags: ['Mobile', 'Civic']
		}
	];
	
	// Blog posts from database
	$: blogPosts = data.blogPosts.length > 0 ? data.blogPosts : [
		{
			id: 1,
			title: "Building Modern Web Applications with Svelte",
			excerpt: "Explore the power of Svelte for creating fast, reactive web applications with minimal boilerplate code.",
			content: "Full content here...",
			author: "Emmanuel Dev",
			publishedAt: "2024-10-10",
			readTime: "8 min read",
			tags: ["Svelte", "JavaScript", "Web Development"],
			featured: true,
			image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop"
		},
		{
			id: 2,
			title: "TypeScript Best Practices for Large Applications",
			excerpt: "Learn essential TypeScript patterns and practices that will make your large-scale applications more maintainable.",
			content: "Full content here...",
			author: "Emmanuel Dev",
			publishedAt: "2024-10-08",
			readTime: "12 min read",
			tags: ["TypeScript", "Best Practices", "Architecture"],
			featured: false,
			image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop"
		},
		{
			id: 3,
			title: "Mastering CSS Grid and Flexbox",
			excerpt: "A comprehensive guide to modern CSS layout techniques that every developer should know.",
			content: "Full content here...",
			author: "Emmanuel Dev",
			publishedAt: "2024-10-05",
			readTime: "10 min read",
			tags: ["CSS", "Layout", "Frontend"],
			featured: false,
			image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop"
		},
		{
			id: 4,
			title: "API Design Principles for Modern Applications",
			excerpt: "Design robust and scalable APIs that developers love to use with these proven principles.",
			content: "Full content here...",
			author: "Emmanuel Dev",
			publishedAt: "2024-10-02",
			readTime: "15 min read",
			tags: ["API", "Backend", "Design"],
			featured: false,
			image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop"
		}
	];
	
	// API fetchers
	async function fetchJoke(): Promise<string> {
		try {
			const response = await fetch('https://v2.jokeapi.dev/joke/Programming?type=single');
			const data = await response.json();
			if (data.joke) {
				return data.joke;
			}
			// Fallback if API fails
			return "Why do programmers prefer dark mode? Because light attracts bugs!";
		} catch {
			return "Error fetching joke. Try again later!";
		}
	}
	
	const fortuneQuotes = [
		'"The best way to predict the future is to invent it."\n— Alan Kay',
		'"Talk is cheap. Show me the code."\n— Linus Torvalds',
		'"Any fool can write code that a computer can understand. Good programmers write code that humans can understand."\n— Martin Fowler',
		'"First, solve the problem. Then, write the code."\n— John Johnson',
		'"Code is like humor. When you have to explain it, it\'s bad."\n— Cory House',
		'"Make it work, make it right, make it fast."\n— Kent Beck',
		'"Simplicity is the soul of efficiency."\n— Austin Freeman',
		'"The most disastrous thing that you can ever learn is your first programming language."\n— Alan Kay',
		'"Programs must be written for people to read, and only incidentally for machines to execute."\n— Harold Abelson'
	];

	async function fetchFortune(): Promise<string> {
		try {
			const response = await fetch('https://api.quotable.io/random?tags=technology,famous-quotes', {
				signal: AbortSignal.timeout(5000)
			});
			
			if (!response.ok) {
				throw new Error('API response not ok');
			}
			
			const data = await response.json();
			if (data.content && data.author) {
				return `"${data.content}"\n— ${data.author}`;
			}
			
			throw new Error('Invalid data format');
		} catch (error) {
			const randomQuote = fortuneQuotes[Math.floor(Math.random() * fortuneQuotes.length)];
			return randomQuote;
		}
	}
	
	// Terminal command handler
	async function handleCommand(cmd: string): Promise<string> {
		const parts = cmd.trim().split(/\s+/);
		const command = parts[0].toLowerCase();
		const args = parts.slice(1);
		
		// pwd - print working directory
		if (command === 'pwd') {
			return currentDirectory;
		}
		
		// cd - change directory
		if (command === 'cd') {
			const target = args[0] || '~';
			if (target === '~' || target === '/') {
				currentDirectory = '~';
				return '';
			} else if (target === 'blog' || target === '/blog') {
				currentDirectory = '~/blog';
				return '';
			} else if (target === 'about' || target === '/about') {
				currentDirectory = '~/about';
				return '';
			} else if (target === '..') {
				if (currentDirectory !== '~') {
					currentDirectory = '~';
				}
				return '';
			} else {
				return `cd: ${target}: No such directory`;
			}
		}
		
		// ls - list directory contents
		if (command === 'ls') {
			if (currentDirectory === '~') {
				return `blog/\nabout/\nREADME.md`;
			} else if (currentDirectory === '~/blog') {
				if (blogPosts.length === 0) {
					return 'No blog posts yet. Create one in the admin panel!';
				}
				return blogPosts.map((post) => 
					`${post.id || 'unknown'}.md  ${post.title}`
				).join('\n');
			} else if (currentDirectory === '~/about') {
				return 'about.md';
			}
			return '';
		}
		
		// cat - view file contents
		if (command === 'cat') {
			if (!args[0]) {
				return 'cat: missing file operand';
			}
			
			const file = args[0].toLowerCase();
			
			if (file === 'readme.md' || file === 'readme') {
				return `# Emmanuel Keifala | Full-Stack Engineer

Technical Lead specializing in distributed systems, payment infrastructure, 
and healthcare interoperability. 3+ years building production-grade applications.

## Quick Links
- 'cat about.md' - Professional background & experience
- 'cd blog' - Technical articles & insights
- 'open about' - Full portfolio page

## Current Focus
- Building Kode: JavaScript runtime in C++
- Technical Lead @ Geneline-X
- Open source contributions

Type 'help' for all available commands.`;
			}
			
			if (file === 'about.md' || file === 'about') {
				return `# Emmanuel Keifala - Full-Stack Engineer

Location: Freetown, Sierra Leone
Email: emmanuelkeifala@gmail.com
GitHub: @EmmanuelKeifala

## Profile
Self-taught Full-Stack Engineer with 3+ years architecting and delivering 
production-grade systems. Specializes in distributed system design, payment 
infrastructure, healthcare interoperability (FHIR/DHIS2), and high-concurrency 
applications. Proven track record leading technical initiatives across fintech 
and healthtech domains.

## Professional Experience
- Technical Lead @ Geneline-X (Aug 2025 - Present)
  * Architected concurrent messaging systems and payment gateway (Go/TS)
  * Led DevOps for distributed microservices architecture

- Senior Full-Stack Engineer @ Oltra-Pay (Feb - Jun 2025)
  * Delivered production fintech mobile app with payment infrastructure

- Lead Backend Engineer @ Lifeblood (May 2024 - May 2025)
  * Engineered FHIR-compliant healthcare platform with 99.9% uptime
  * Built DHIS2 integration pipelines

## Technical Stack
Languages: JavaScript/TypeScript, Go, Python, C++
Frontend: React/Next.js, Svelte, React Native
Backend: Node.js, RESTful APIs, Microservices
Infrastructure: Docker, CI/CD, Cloud Services
Specializations: Payment Systems, Healthcare Interoperability, System Architecture

## Featured Projects
- Kode: JavaScript runtime in C++ (Active Development)
- Geneline-X Payment Gateway: Production payment infrastructure
- Triage AI: Intelligent patient triage system
- 3D Chemical Structures: WebGL molecular visualizer

Use 'open about' to view full portfolio in browser.`;
			}
			
			// Check for blog post by ID
			const postId = parseInt(file.replace('.md', ''));
			if (!isNaN(postId)) {
				const post = blogPosts.find(p => p.id === postId);
				if (post) {
					return `# ${post.title}

Author: ${post.author}
Date: ${post.publishedAt}
Read Time: ${post.readTime}
Tags: ${post.tags.join(', ')}

---

${post.excerpt}

${post.content}

---

Use 'open ${post.id}' to view full post in browser.`;
				}
			}
			
			return `cat: ${file}: No such file or directory`;
		}
		
		// open - navigate to page
		if (command === 'open') {
			if (!args[0]) {
				return 'open: missing argument\nUsage: open <post-id> | open blog | open about';
			}
			
			const target = args[0].toLowerCase();
			
			if (target === 'blog') {
				window.location.href = '/blog';
				return 'Opening blog...';
			}
			
			if (target === 'about') {
				window.location.href = '/about';
				return 'Opening about page...';
			}
			
			const postId = parseInt(target);
			if (!isNaN(postId)) {
				window.location.href = `/blog/${postId}`;
				return `Opening blog post ${postId}...`;
			}
			
			return `open: ${target}: Invalid target`;
		}
		
		// help
		if (command === 'help') {
			return `Available commands:

Navigation:
  pwd                 Print current directory
  cd <dir>            Change directory (blog, about, ~, ..)
  ls                  List directory contents
  cat <file>          View file contents
  open <target>       Navigate to page (post-id, blog, about)

Utilities:
  help                Show this help message
  clear               Clear terminal screen
  echo <text>         Print text
  fortune             Get inspirational quote
  joke                Get programming joke
  flip                Flip a coin

Fun:
  rm -rf /            Try your luck (not really!)
  exit                Try to leave the terminal

Examples:
  cd blog             Go to blog directory
  ls                  List blog posts
  cat 1.md            Read blog post #1
  open 1              Open blog post #1 in browser`;
		}
		
		// fortune
		if (command === 'fortune') {
			return await fetchFortune();
		}
		
		// echo
		if (command === 'echo') {
			return args.join(' ');
		}
		
		// joke
		if (command === 'joke') {
			return await fetchJoke();
		}
		
		// flip
		if (command === 'flip') {
			return Math.random() < 0.5 ? "Heads" : "Tails";
		}
		
		// clear
		if (command === 'clear') {
			terminalHistory = [];
			return '';
		}
		
		// exit
		if (command === 'exit') {
			return "You can't escape the terminal!";
		}
		
		// rm -rf
		if (cmd.trim() === 'rm -rf /') {
			return "Nice try. Not on my watch! 😎";
		}
		
		// Secret commands (obfuscated)
		if (command === 'sudo') {
			return args[0] === 'su' 
				? "Access granted. Just kidding! Try clicking the logo 5 times 😉"
				: "This incident will be reported.";
		}
		
		if (command === 'hack' || command === 'hacker') {
			return "[████████████████████] 100%\nAccess denied! Try console.log('help()') instead 🔐";
		}
		
		if (command === '42') {
			return "The Answer to the Ultimate Question of Life, the Universe, and Everything 🌌";
		}
		
		if (command === 'matrix') {
			return "Wake up, Neo... 🟢 Try 'matrix()' in browser console!";
		}
		
		if (command === 'konami') {
			return "Try: ↑↑↓↓←→←→BA on your keyboard 🎮";
		}
		
		if (command === 'secret' || command === 'secrets') {
			return `🗝️  Hidden features detected:
- Press Shift twice quickly for admin access
- Click logo 5 times for admin access  
- Open browser console for more secrets
- Type 'help()' in console for easter eggs`;
		}
		
		if (command === 'whoami') {
			return "emmanuel@emlogs:~$ A developer who loves easter eggs 🥚";
		}
		
		if (command === 'date') {
			return new Date().toString();
		}
		
		if (command === 'uname') {
			return args[0] === '-a' 
				? `emlogs ${navigator.userAgent}`
				: "emlogs";
		}
		
		return `Command not found: ${command}. Type 'help' for available commands.`;
	}
	
	// Tab completion logic
	function getTabCompletions(input: string): string[] {
		const parts = input.trim().split(/\s+/);
		const command = parts[0].toLowerCase();
		const arg = parts[1] || '';
		
		// Command completion
		if (parts.length === 1) {
			const commands = ['cd', 'ls', 'cat', 'pwd', 'open', 'help', 'clear', 'echo', 'fortune', 'joke', 'flip', 'exit'];
			return commands.filter(cmd => cmd.startsWith(input.toLowerCase()));
		}
		
		// Argument completion
		if (command === 'cd') {
			const dirs = ['blog', 'about', '~', '..'];
			return dirs.filter(dir => dir.startsWith(arg));
		}
		
		if (command === 'cat') {
			if (currentDirectory === '~') {
				const files = ['README.md', 'about.md'];
				return files.filter(f => f.toLowerCase().startsWith(arg.toLowerCase()));
			} else if (currentDirectory === '~/blog') {
				const files = blogPosts.map(p => `${p.id}.md`);
				return files.filter(f => f.startsWith(arg));
			}
		}
		
		if (command === 'open') {
			const targets = ['blog', 'about', ...blogPosts.map(p => p.id.toString())];
			return targets.filter(t => t.startsWith(arg));
		}
		
		return [];
	}
	
	function handleKeyDown(e: KeyboardEvent) {
		if (e.key === 'Tab') {
			e.preventDefault();
			
			const completions = getTabCompletions(terminalInput);
			
			if (completions.length === 0) return;
			
			if (completions.length === 1) {
				// Single completion - auto-complete
				const parts = terminalInput.trim().split(/\s+/);
				if (parts.length === 1) {
					terminalInput = completions[0] + ' ';
				} else {
					parts[parts.length - 1] = completions[0];
					terminalInput = parts.join(' ') + ' ';
				}
				tabCompletionOptions = [];
				tabCompletionIndex = 0;
			} else {
				// Multiple completions - cycle through them
				if (JSON.stringify(completions) !== JSON.stringify(tabCompletionOptions)) {
					tabCompletionOptions = completions;
					tabCompletionIndex = 0;
				} else {
					tabCompletionIndex = (tabCompletionIndex + 1) % completions.length;
				}
				
				const parts = terminalInput.trim().split(/\s+/);
				if (parts.length === 1) {
					terminalInput = completions[tabCompletionIndex];
				} else {
					parts[parts.length - 1] = completions[tabCompletionIndex];
					terminalInput = parts.join(' ');
				}
			}
		} else {
			// Reset tab completion on any other key
			tabCompletionOptions = [];
			tabCompletionIndex = 0;
		}
	}
	
	async function handleSubmit(e: Event) {
		e.preventDefault();
		if (terminalInput.trim() === '') return;
		
		const currentInput = terminalInput;
		const dirBeforeCommand = currentDirectory;
		terminalInput = '';
		tabCompletionOptions = [];
		tabCompletionIndex = 0;
		
		// Show loading indicator for async commands
		const needsLoading = ['joke', 'fortune'].includes(currentInput.trim().toLowerCase());
		
		if (needsLoading) {
			terminalHistory = [...terminalHistory, {
				input: currentInput,
				output: 'Loading...',
				timestamp: new Date(),
				directory: dirBeforeCommand
			}];
		}
		
		const output = await handleCommand(currentInput);
		
		if (needsLoading) {
			// Replace loading message with actual output
			terminalHistory = [
				...terminalHistory.slice(0, -1),
				{
					input: currentInput,
					output,
					timestamp: new Date(),
					directory: dirBeforeCommand
				}
			];
		} else if (output !== '') {
			terminalHistory = [...terminalHistory, {
				input: currentInput,
				output,
				timestamp: new Date(),
				directory: dirBeforeCommand
			}];
		}
	}
	
	onMount(async () => {
		// Show about message on load
		const aboutOutput = await handleCommand('cat README.md');
		terminalHistory = [{
			input: 'cat README.md',
			output: aboutOutput,
			timestamp: new Date(),
			directory: '~'
		}];
		
		// Auto-focus terminal input
		setTimeout(() => {
			const isMobile = window.innerWidth < 768 || 
				/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
				'ontouchstart' in window || 
				navigator.maxTouchPoints > 0;
			
			if (inputRef && !isMobile) {
				inputRef.focus();
			}
		}, 300);
	});
	
	// Auto-scroll terminal to bottom when new content is added
	let lastHistoryLength = 0;
	$: if (terminalHistory.length && terminalRef && terminalHistory.length !== lastHistoryLength) {
		lastHistoryLength = terminalHistory.length;
		setTimeout(() => {
			if (terminalRef) {
				terminalRef.scrollTop = terminalRef.scrollHeight;
			}
		}, 10);
	}
	
</script>

<svelte:head>
	<title>Emmanuel Keifala | Full-Stack Engineer</title>
	<meta name="description" content="Full-Stack Engineer specializing in distributed systems, payment infrastructure, and healthcare interoperability. Technical Lead with 3+ years building production systems. View projects, articles, and technical insights." />
</svelte:head>

<div class="container max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 font-mono">
	<!-- Interactive Terminal Section -->
	<section class="mb-12">
		<div class="rounded-lg overflow-hidden shadow-lg border border-githubBorder bg-githubCard">
			<!-- Terminal Header -->
			<div class="flex items-center h-8 px-4 bg-githubBg border-b border-githubBorder">
				<span class="w-3 h-3 rounded-full bg-[#ff5f56] mr-2"></span>
				<span class="w-3 h-3 rounded-full bg-[#ffbd2e] mr-2"></span>
				<span class="w-3 h-3 rounded-full bg-[#39d353]"></span>
				<span class="ml-4 text-xs text-githubMuted font-mono">gnome-terminal</span>
			</div>
			
			<!-- Terminal Content -->
			<div 
				bind:this={terminalRef}
				class="p-4 h-96 overflow-y-auto font-mono text-[15px] text-githubText scroll-smooth"
				style="background: #161b22; scrollbar-width: thin; scrollbar-color: #39d353 #161b22;"
			>
				{#each terminalHistory as entry}
					<div class="mb-2">
						<div>
							<span class="text-githubGreen">Ξ {entry.directory || '~'} →</span>
							<span class="ml-2">{entry.input}</span>
						</div>
						<div class="mt-1 pl-2 text-githubMuted whitespace-pre-line">
							{entry.output}
						</div>
					</div>
				{/each}
				
				<!-- Current Input Line -->
				<form on:submit={handleSubmit} class="flex items-center">
					<span class="text-githubGreen">Ξ {currentDirectory} →</span>
					<input
						bind:this={inputRef}
						bind:value={terminalInput}
						on:keydown={handleKeyDown}
						type="text"
						class="ml-2 flex-1 bg-transparent border-none outline-none text-githubText font-mono"
						autocomplete="off"
						spellcheck="false"
					/>
				</form>
			</div>
		</div>
	</section>

	<!-- Featured Projects Section -->
	<section class="mb-8 sm:mb-12">
		<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-2">
			<h2 class="text-xl sm:text-2xl font-bold text-githubGreen">Featured Projects</h2>
			<a href="/about" class="text-githubBlue hover:underline text-sm">View all projects</a>
		</div>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
			{#each featuredProjects as project}
				<a 
					href={project.url}
					target="_blank"
					class="block border border-githubBorder bg-githubCard p-4 sm:p-5 hover:bg-[#1c2128] transition-colors group touch-manipulation"
					class:pointer-events-none={project.url === '#'}
					class:opacity-75={project.url === '#'}
				>
					<div class="flex flex-col gap-3 mb-3">
						<div class="flex-1">
							<div class="flex flex-wrap items-center gap-2 mb-2">
								<h3 class="text-base sm:text-lg font-semibold text-githubBlue group-hover:underline">{project.name}</h3>
								{#if project.status}
									<span class="text-xs px-2 py-0.5 bg-githubGreen text-githubBg font-semibold whitespace-nowrap">
										{project.status}
									</span>
								{/if}
							</div>
							<p class="text-githubMuted text-xs sm:text-sm leading-relaxed">
								{project.description}
							</p>
						</div>
					</div>
					<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
						<div class="flex flex-wrap gap-1.5 sm:gap-2">
							{#each project.tags as tag}
								<span class="text-xs px-2 py-1 border border-githubBorder text-githubMuted whitespace-nowrap">
									{tag}
								</span>
							{/each}
						</div>
						<span class="text-xs text-githubGreen font-mono whitespace-nowrap">{project.language}</span>
					</div>
				</a>
			{/each}
		</div>
	</section>

	<!-- Blog Posts Section -->
	<section>
		<h2 class="text-xl sm:text-2xl font-bold text-githubGreen mb-4 sm:mb-6">Recent Posts</h2>
		<div class="space-y-4 sm:space-y-6">
			{#each blogPosts as post}
				<a href="/blog/{post.id}" class="block border border-githubBorder bg-githubCard p-4 sm:p-6 hover:bg-[#1c2128] transition-colors group touch-manipulation">
					<div class="mb-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1 sm:gap-0">
						<span class="text-githubGreen text-xs sm:text-sm">[{post.publishedAt}]</span>
						<span class="hidden sm:inline ml-2 text-githubMuted text-xs sm:text-sm">INFO:</span>
						<span class="text-githubBlue group-hover:underline text-base sm:text-lg font-semibold sm:ml-2">{post.title}</span>
						<span class="text-githubMuted text-xs sm:text-sm sm:ml-2">({post.readTime})</span>
					</div>
					<div class="text-githubText mb-3 text-xs sm:text-sm sm:pl-2 leading-relaxed">
						{post.excerpt}
					</div>
					<div class="flex flex-wrap gap-1.5 sm:gap-2 sm:pl-2">
						{#each post.tags as tag}
							<span class="px-2 py-1 border border-githubBorder text-xs text-githubGreen bg-transparent font-mono transition-colors duration-200 group-hover:border-githubGreen">
								{tag}
							</span>
						{/each}
					</div>
				</a>
			{/each}
		</div>
	</section>
</div>
