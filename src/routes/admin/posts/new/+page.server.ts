import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import prisma from '$lib/server/database';

export const load: PageServerLoad = async ({ cookies }) => {
	const session = cookies.get('session');
	
	if (!session) {
		throw redirect(303, '/admin/login');
	}
	
	return { user: JSON.parse(session) };
};

export const actions = {
	default: async ({ request, cookies }) => {
		const session = cookies.get('session');
		if (!session) {
			throw redirect(303, '/admin/login');
		}
		
		const user = JSON.parse(session);
		const data = await request.formData();
		
		const title = data.get('title')?.toString();
		const excerpt = data.get('excerpt')?.toString();
		const content = data.get('content')?.toString();
		const tags = data.get('tags')?.toString();
		const readTime = data.get('readTime')?.toString();
		const featured = data.get('featured') === 'on';
		const image = data.get('image')?.toString();
		
		if (!title || !excerpt || !content || !tags || !readTime) {
			return fail(400, { error: 'All fields are required' });
		}
		
		const tagsArray = tags.split(',').map(t => t.trim()).filter(Boolean);
		
		// Generate next slug
		const lastPost = await prisma.blogPost.findFirst({
			orderBy: { slug: 'desc' }
		});
		const nextSlug = lastPost ? lastPost.slug + 1 : 1;
		
		const post = await prisma.blogPost.create({
			data: {
				slug: nextSlug,
				title,
				excerpt,
				content,
				author: user.name,
				authorId: user.id,
				publishedAt: new Date().toISOString().split('T')[0],
				readTime,
				tags: JSON.stringify(tagsArray),
				featured,
				image: image || null
			}
		});
		
		throw redirect(303, '/admin/dashboard');
	}
} satisfies Actions;
