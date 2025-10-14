import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import { authenticateUser } from '$lib/server/auth';

export const actions = {
	default: async ({ request, cookies }) => {
		const data = await request.formData();
		const email = data.get('email')?.toString();
		const password = data.get('password')?.toString();
		
		if (!email || !password) {
			return fail(400, { error: 'Email and password are required' });
		}
		
		const user = await authenticateUser(email, password);
		
		if (!user) {
			return fail(401, { error: 'Invalid email or password' });
		}
		
		// Set session cookie
		cookies.set('session', JSON.stringify(user), {
			path: '/',
			httpOnly: true,
			sameSite: 'strict',
			secure: process.env.NODE_ENV === 'production',
			maxAge: 60 * 60 * 24 * 7 // 1 week
		});
		
		throw redirect(303, '/admin/dashboard');
	}
} satisfies Actions;
