import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import prisma from '$lib/server/database';
import { markdownToHtml } from '$lib/markdown';

export const load: PageServerLoad = async ({ params }) => {
	const slug = parseInt(params.id);
	const tutorial = isNaN(slug) 
		? await prisma.tutorial.findUnique({ where: { id: params.id } })
		: await prisma.tutorial.findUnique({ where: { slug } });
	
	if (!tutorial) {
		throw error(404, 'Tutorial not found');
	}
	
	const tags = JSON.parse(tutorial.tags);
	const relatedTutorials = await prisma.tutorial.findMany({
		where: {
			id: { not: tutorial.id }
		},
		take: 3,
		orderBy: { createdAt: 'desc' }
	});
	
	return {
		tutorial: {
			id: tutorial.id,
			slug: tutorial.slug,
			title: tutorial.title,
			excerpt: tutorial.excerpt,
			content: markdownToHtml(tutorial.content),
			author: tutorial.author,
			publishedAt: tutorial.publishedAt,
			readTime: tutorial.readTime,
			tags: tags,
			featured: tutorial.featured,
			image: tutorial.image,
			likes: tutorial.likes,
			difficulty: tutorial.difficulty,
			prerequisites: tutorial.prerequisites ? JSON.parse(tutorial.prerequisites) : [],
			topics: JSON.parse(tutorial.topics),
			githubRepo: tutorial.githubRepo,
			demoUrl: tutorial.demoUrl
		},
		relatedTutorials: relatedTutorials.map(t => ({
			id: t.id,
			slug: t.slug,
			title: t.title,
			excerpt: t.excerpt,
			publishedAt: t.publishedAt,
			readTime: t.readTime,
			tags: JSON.parse(t.tags),
			difficulty: t.difficulty
		}))
	};
};
