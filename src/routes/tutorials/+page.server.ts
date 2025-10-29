import type { PageServerLoad } from './$types';
import prisma from '$lib/server/database';

export const load: PageServerLoad = async () => {
	const tutorials = await prisma.tutorial.findMany({
		orderBy: { createdAt: 'desc' }
	});
	
	return {
		tutorials: tutorials.map(tutorial => ({
			id: tutorial.slug,
			title: tutorial.title,
			excerpt: tutorial.excerpt,
			content: tutorial.content,
			author: tutorial.author,
			publishedAt: tutorial.publishedAt,
			readTime: tutorial.readTime,
			tags: JSON.parse(tutorial.tags),
			featured: tutorial.featured,
			image: tutorial.image,
			difficulty: tutorial.difficulty,
			prerequisites: tutorial.prerequisites ? JSON.parse(tutorial.prerequisites) : [],
			topics: JSON.parse(tutorial.topics),
			githubRepo: tutorial.githubRepo,
			demoUrl: tutorial.demoUrl
		}))
	};
};
