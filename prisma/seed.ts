import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
	// Create admin user
	const hashedPassword = await bcrypt.hash('admin123', 10);
	
	const user = await prisma.user.upsert({
		where: { email: 'emmanuelkeifala@gmail.com' },
		update: {},
		create: {
			email: 'emmanuelkeifala@gmail.com',
			password: hashedPassword,
			name: 'Emmanuel Keifala'
		}
	});
	
	console.log('✓ Created user:', user.email);
	console.log('✓ Password: admin123');
	console.log('\nYou can now login at /admin/login');
}

main()
	.catch((e) => {
		console.error(e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
