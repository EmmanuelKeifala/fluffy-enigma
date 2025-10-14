import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import prisma from '$lib/server/database';

export const POST: RequestHandler = async ({ url, cookies }) => {
	const session = cookies.get('session');
	if (!session) {
		throw redirect(303, '/admin/login');
	}
	
	const id = url.searchParams.get('id');
	if (!id) {
		throw redirect(303, '/admin/dashboard');
	}
	
	await prisma.blogPost.delete({
		where: { id }
	});
	
	throw redirect(303, '/admin/dashboard');
};
