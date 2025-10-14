import type { PageServerLoad } from './$types';
import prisma from '$lib/server/database';

export const load: PageServerLoad = async () => {
	const posts = await prisma.blogPost.findMany({
		orderBy: { createdAt: 'desc' },
		take: 10
	});
	
	return {
		blogPosts: posts.map(post => ({
			id: post.slug, // Use slug as id for cleaner URLs
			title: post.title,
			excerpt: post.excerpt,
			content: post.content,
			author: post.author,
			publishedAt: post.publishedAt,
			readTime: post.readTime,
			tags: JSON.parse(post.tags),
			featured: post.featured,
			image: post.image
		}))
	};
};
