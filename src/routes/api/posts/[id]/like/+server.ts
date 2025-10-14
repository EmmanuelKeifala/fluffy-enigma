import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import prisma from '$lib/server/database';

export const POST: RequestHandler = async ({ params }) => {
	try {
		// Parse ID - could be slug (number) or UUID (string)
		const slug = parseInt(params.id);
		const post = isNaN(slug)
			? await prisma.blogPost.findUnique({ where: { id: params.id } })
			: await prisma.blogPost.findUnique({ where: { slug } });
		
		if (!post) {
			return json({ error: 'Post not found' }, { status: 404 });
		}
		
		// Increment likes
		const updated = await prisma.blogPost.update({
			where: { id: post.id },
			data: { likes: post.likes + 1 }
		});
		
		return json({ likes: updated.likes });
	} catch (error) {
		console.error('Error updating likes:', error);
		return json({ error: 'Failed to update likes' }, { status: 500 });
	}
};

export const DELETE: RequestHandler = async ({ params }) => {
	try {
		// Parse ID - could be slug (number) or UUID (string)
		const slug = parseInt(params.id);
		const post = isNaN(slug)
			? await prisma.blogPost.findUnique({ where: { id: params.id } })
			: await prisma.blogPost.findUnique({ where: { slug } });
		
		if (!post) {
			return json({ error: 'Post not found' }, { status: 404 });
		}
		
		// Decrement likes (don't go below 0)
		const updated = await prisma.blogPost.update({
			where: { id: post.id },
			data: { likes: Math.max(0, post.likes - 1) }
		});
		
		return json({ likes: updated.likes });
	} catch (error) {
		console.error('Error updating likes:', error);
		return json({ error: 'Failed to update likes' }, { status: 500 });
	}
};
