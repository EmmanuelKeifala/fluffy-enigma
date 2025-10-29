import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import prisma from '$lib/server/database';
import { markdownToHtml } from '$lib/markdown';

export const load: PageServerLoad = async ({ params }) => {
	// Try to parse as number first (slug), otherwise use as UUID
	const slug = parseInt(params.id);
	const post = isNaN(slug) 
		? await prisma.blogPost.findUnique({ where: { id: params.id } })
		: await prisma.blogPost.findUnique({ where: { slug } });
	
	if (!post) {
		throw error(404, 'Blog post not found');
	}
	
	// Get related posts (same tags)
	const tags = JSON.parse(post.tags);
	const relatedPosts = await prisma.blogPost.findMany({
		where: {
			id: { not: post.id }
		},
		take: 3,
		orderBy: { createdAt: 'desc' }
	});
	
	return {
		post: {
			id: post.id,
			slug: post.slug,
			title: post.title,
			excerpt: post.excerpt,
			content: markdownToHtml(post.content),
			author: post.author,
			publishedAt: post.publishedAt,
			readTime: post.readTime,
			tags: tags,
			featured: post.featured,
			image: post.image,
			likes: post.likes
		},
		relatedPosts: relatedPosts.map(p => ({
			id: p.id,
			slug: p.slug,
			title: p.title,
			excerpt: p.excerpt,
			publishedAt: p.publishedAt,
			readTime: p.readTime,
			tags: JSON.parse(p.tags)
		}))
	};
};
