import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import prisma from '$lib/server/database';

export const POST: RequestHandler = async ({ params }) => {
	try {
		const slug = parseInt(params.id);
		const tutorial = isNaN(slug)
			? await prisma.tutorial.findUnique({ where: { id: params.id } })
			: await prisma.tutorial.findUnique({ where: { slug } });
		
		if (!tutorial) {
			return json({ error: 'Tutorial not found' }, { status: 404 });
		}
		
		const updated = await prisma.tutorial.update({
			where: { id: tutorial.id },
			data: { likes: tutorial.likes + 1 }
		});
		
		return json({ likes: updated.likes });
	} catch (error) {
		console.error('Error updating likes:', error);
		return json({ error: 'Failed to update likes' }, { status: 500 });
	}
};

export const DELETE: RequestHandler = async ({ params }) => {
	try {
		const slug = parseInt(params.id);
		const tutorial = isNaN(slug)
			? await prisma.tutorial.findUnique({ where: { id: params.id } })
			: await prisma.tutorial.findUnique({ where: { slug } });
		
		if (!tutorial) {
			return json({ error: 'Tutorial not found' }, { status: 404 });
		}
		
		const updated = await prisma.tutorial.update({
			where: { id: tutorial.id },
			data: { likes: Math.max(0, tutorial.likes - 1) }
		});
		
		return json({ likes: updated.likes });
	} catch (error) {
		console.error('Error updating likes:', error);
		return json({ error: 'Failed to update likes' }, { status: 500 });
	}
};
