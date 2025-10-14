<script lang="ts">
	import { enhance } from '$app/forms';
	import { ArrowLeft } from 'lucide-svelte';
	
	let { form = $bindable() } = $props<{ form?: { error?: string } | null }>();
</script>

<svelte:head>
	<title>New Post - Admin</title>
</svelte:head>

<div class="min-h-screen bg-githubBg">
	<div class="max-w-4xl mx-auto px-4 py-8">
		<div class="mb-8">
			<a
				href="/admin/dashboard"
				class="inline-flex items-center gap-2 text-githubBlue hover:underline mb-4"
			>
				<ArrowLeft class="w-4 h-4" />
				Back to Dashboard
			</a>
			<h1 class="text-3xl font-bold text-githubGreen font-mono">$ new blog post</h1>
		</div>
		
		{#if form?.error}
			<div class="mb-4 p-4 border border-red-500 bg-red-500/10 text-red-400 text-sm">
				{form.error}
			</div>
		{/if}
		
		<form method="POST" use:enhance class="border border-githubBorder bg-githubCard p-8">
			<div class="mb-6">
				<label for="title" class="block text-sm font-mono text-githubText mb-2">
					Title *
				</label>
				<input
					type="text"
					id="title"
					name="title"
					required
					class="w-full px-4 py-2 bg-githubBg border border-githubBorder text-githubText font-mono focus:outline-none focus:border-githubGreen"
					placeholder="Your awesome blog title"
				/>
			</div>
			
			<div class="mb-6">
				<label for="excerpt" class="block text-sm font-mono text-githubText mb-2">
					Excerpt *
				</label>
				<textarea
					id="excerpt"
					name="excerpt"
					required
					rows="3"
					class="w-full px-4 py-2 bg-githubBg border border-githubBorder text-githubText font-mono focus:outline-none focus:border-githubGreen"
					placeholder="Short description of your post"
				></textarea>
			</div>
			
			<div class="mb-6">
				<label for="content" class="block text-sm font-mono text-githubText mb-2">
					Content * (Supports Markdown)
				</label>
				<textarea
					id="content"
					name="content"
					required
					rows="15"
					class="w-full px-4 py-2 bg-githubBg border border-githubBorder text-githubText font-mono focus:outline-none focus:border-githubGreen"
					placeholder="Write your content here..."
				></textarea>
			</div>
			
			<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
				<div>
					<label for="tags" class="block text-sm font-mono text-githubText mb-2">
						Tags * (comma-separated)
					</label>
					<input
						type="text"
						id="tags"
						name="tags"
						required
						class="w-full px-4 py-2 bg-githubBg border border-githubBorder text-githubText font-mono focus:outline-none focus:border-githubGreen"
						placeholder="JavaScript, React, Tutorial"
					/>
				</div>
				
				<div>
					<label for="readTime" class="block text-sm font-mono text-githubText mb-2">
						Read Time *
					</label>
					<input
						type="text"
						id="readTime"
						name="readTime"
						required
						class="w-full px-4 py-2 bg-githubBg border border-githubBorder text-githubText font-mono focus:outline-none focus:border-githubGreen"
						placeholder="5 min read"
					/>
				</div>
			</div>
			
			<div class="mb-6">
				<label for="image" class="block text-sm font-mono text-githubText mb-2">
					Image URL (optional)
				</label>
				<input
					type="url"
					id="image"
					name="image"
					class="w-full px-4 py-2 bg-githubBg border border-githubBorder text-githubText font-mono focus:outline-none focus:border-githubGreen"
					placeholder="https://..."
				/>
			</div>
			
			<div class="mb-8">
				<label class="flex items-center gap-2 text-githubText cursor-pointer">
					<input
						type="checkbox"
						name="featured"
						class="w-4 h-4 bg-githubBg border border-githubBorder"
					/>
					<span class="text-sm font-mono">Feature this post</span>
				</label>
			</div>
			
			<div class="flex gap-4">
				<button
					type="submit"
					class="px-6 py-3 bg-githubGreen text-githubBg font-mono font-bold hover:bg-[#2ea043] transition-colors"
				>
					Publish Post
				</button>
				<a
					href="/admin/dashboard"
					class="px-6 py-3 border border-githubBorder text-githubText hover:bg-githubBg transition-colors font-mono"
				>
					Cancel
				</a>
			</div>
		</form>
	</div>
</div>
