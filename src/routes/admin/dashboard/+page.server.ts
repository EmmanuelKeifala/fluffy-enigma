import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import prisma from '$lib/server/database';

export const load: PageServerLoad = async ({ cookies }) => {
	const session = cookies.get('session');
	
	if (!session) {
		throw redirect(303, '/admin/login');
	}
	
	const user = JSON.parse(session);
	
	const posts = await prisma.blogPost.findMany({
		orderBy: { createdAt: 'desc' }
	});
	
	return {
		user,
		posts: posts.map(post => ({
			...post,
			tags: JSON.parse(post.tags)
		}))
	};
};
