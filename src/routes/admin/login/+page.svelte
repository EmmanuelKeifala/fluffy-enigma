<script lang="ts">
	import { enhance } from '$app/forms';
	
	let { form = $bindable() } = $props<{ form?: { error?: string } | null }>();
</script>

<svelte:head>
	<title>Admin Login - emlogs</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center px-4 py-12">
	<div class="max-w-md w-full border border-githubBorder bg-githubCard p-8">
		<h1 class="text-3xl font-bold text-githubGreen mb-2 font-mono">$ admin login</h1>
		<p class="text-githubMuted mb-8">Access the blog management system</p>
		
		{#if form?.error}
			<div class="mb-4 p-4 border border-red-500 bg-red-500/10 text-red-400 text-sm">
				{form.error}
			</div>
		{/if}
		
		<form method="POST" use:enhance>
			<div class="mb-4">
				<label for="email" class="block text-sm font-mono text-githubText mb-2">
					Email
				</label>
				<input
					type="email"
					id="email"
					name="email"
					required
					class="w-full px-4 py-2 bg-githubBg border border-githubBorder text-githubText font-mono focus:outline-none focus:border-githubGreen"
					placeholder="your@email.com"
				/>
			</div>
			
			<div class="mb-6">
				<label for="password" class="block text-sm font-mono text-githubText mb-2">
					Password
				</label>
				<input
					type="password"
					id="password"
					name="password"
					required
					class="w-full px-4 py-2 bg-githubBg border border-githubBorder text-githubText font-mono focus:outline-none focus:border-githubGreen"
					placeholder="••••••••"
				/>
			</div>
			
			<button
				type="submit"
				class="w-full py-3 bg-githubGreen text-githubBg font-mono font-bold hover:bg-[#2ea043] transition-colors"
			>
				Login
			</button>
		</form>
		
		<p class="mt-6 text-center text-sm text-githubMuted">
			First time? Contact admin to create an account.
		</p>
	</div>
</div>
