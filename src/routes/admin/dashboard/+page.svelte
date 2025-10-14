<script lang="ts">
	import { Plus, Edit, Trash2, LogOut } from 'lucide-svelte';
	import type { PageData } from './$types';
	
	export let data: PageData;
</script>

<svelte:head>
	<title>Admin Dashboard - emlogs</title>
</svelte:head>

<div class="min-h-screen bg-githubBg">
	<!-- Header -->
	<header class="border-b border-githubBorder">
		<div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
			<div>
				<h1 class="text-2xl font-bold text-githubGreen font-mono">$ admin dashboard</h1>
				<p class="text-sm text-githubMuted">Welcome, {data.user.name}</p>
			</div>
			<form method="POST" action="/admin/logout">
				<button
					type="submit"
					class="flex items-center gap-2 px-4 py-2 border border-githubBorder text-githubMuted hover:text-githubGreen transition-colors"
				>
					<LogOut class="w-4 h-4" />
					Logout
				</button>
			</form>
		</div>
	</header>
	
	<!-- Main Content -->
	<main class="max-w-7xl mx-auto px-4 py-8">
		<!-- Actions -->
		<div class="mb-8 flex justify-between items-center">
			<h2 class="text-xl font-bold text-githubText">Blog Posts ({data.posts.length})</h2>
			<a
				href="/admin/posts/new"
				class="flex items-center gap-2 px-4 py-2 bg-githubGreen text-githubBg font-mono font-bold hover:bg-[#2ea043] transition-colors"
			>
				<Plus class="w-4 h-4" />
				New Post
			</a>
		</div>
		
		<!-- Posts List -->
		<div class="space-y-4">
			{#if data.posts.length === 0}
				<div class="border border-githubBorder bg-githubCard p-8 text-center">
					<p class="text-githubMuted">No blog posts yet. Create your first post!</p>
				</div>
			{:else}
				{#each data.posts as post}
					<div class="border border-githubBorder bg-githubCard p-6 hover:bg-[#1c2128] transition-colors">
						<div class="flex justify-between items-start gap-4">
							<div class="flex-1">
								<h3 class="text-lg font-semibold text-githubBlue mb-2">
									{post.title}
								</h3>
								<p class="text-sm text-githubMuted mb-3">
									{post.excerpt}
								</p>
								<div class="flex items-center gap-4 text-xs text-githubMuted">
									<span>{post.publishedAt}</span>
									<span>{post.readTime}</span>
									<span>By {post.author}</span>
									{#if post.featured}
										<span class="px-2 py-1 bg-githubGreen/20 text-githubGreen border border-githubGreen">
											Featured
										</span>
									{/if}
								</div>
								<div class="flex gap-2 mt-3">
									{#each post.tags as tag}
										<span class="px-2 py-1 text-xs border border-githubBorder text-githubGreen">
											{tag}
										</span>
									{/each}
								</div>
							</div>
							<div class="flex gap-2">
								<a
									href="/admin/posts/edit/{post.id}"
									class="p-2 border border-githubBorder text-githubBlue hover:bg-githubBg transition-colors"
									title="Edit"
								>
									<Edit class="w-4 h-4" />
								</a>
								<form method="POST" action="/admin/posts/delete?id={post.id}" onsubmit={(e) => { if (!confirm('Are you sure you want to delete this post?')) e.preventDefault(); }}>
									<button
										type="submit"
										class="p-2 border border-githubBorder text-red-400 hover:bg-githubBg transition-colors"
										title="Delete"
									>
										<Trash2 class="w-4 h-4" />
									</button>
								</form>
							</div>
						</div>
					</div>
				{/each}
			{/if}
		</div>
	</main>
</div>
