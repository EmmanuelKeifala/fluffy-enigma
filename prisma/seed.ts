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
	
	console.log('Created user:', user.email);
	console.log('Password: admin123');
	
	// Create sample tutorials
	const tutorialsData = [
		{
			slug: 1,
			title: 'Build a Full-Stack App with SvelteKit and Prisma',
			excerpt: 'Learn how to build a modern full-stack application using SvelteKit, Prisma ORM, and TypeScript from scratch.',
			content: `# Build a Full-Stack App with SvelteKit and Prisma

## Introduction
In this comprehensive tutorial, you'll learn how to build a full-stack web application using modern tools.

## Prerequisites
- Basic knowledge of JavaScript
- Node.js installed on your machine
- Familiarity with TypeScript (helpful but not required)

## Setting Up the Project

\`\`\`bash
npm create svelte@latest my-app
cd my-app
npm install
\`\`\`

## Installing Dependencies

\`\`\`bash
npm install @prisma/client
npm install -D prisma
\`\`\`

## Database Setup

Initialize Prisma:

\`\`\`bash
npx prisma init
\`\`\`

Define your schema in \`prisma/schema.prisma\`:

\`\`\`prisma
model User {
  id    String @id @default(uuid())
  email String @unique
  name  String
}
\`\`\`

## Creating API Routes

Create a new file \`src/routes/api/users/+server.ts\`:

\`\`\`typescript
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import prisma from '$lib/server/database';

export const GET: RequestHandler = async () => {
  const users = await prisma.user.findMany();
  return json(users);
};
\`\`\`

## Building the Frontend

Create a page to display users:

\`\`\`svelte
<script lang="ts">
  import { onMount } from 'svelte';
  
  let users = [];
  
  onMount(async () => {
    const response = await fetch('/api/users');
    users = await response.json();
  });
</script>

<h1>Users</h1>
<ul>
  {#each users as user}
    <li>{user.name} - {user.email}</li>
  {/each}
</ul>
\`\`\`

## Conclusion

You've now built a full-stack application with SvelteKit and Prisma!`,
			author: 'Emmanuel Keifala',
			authorId: user.id,
			publishedAt: new Date().toISOString(),
			readTime: '25 min',
			tags: JSON.stringify(['SvelteKit', 'Prisma', 'TypeScript', 'Full-Stack']),
			difficulty: 'intermediate',
			prerequisites: JSON.stringify(['JavaScript basics', 'Node.js', 'HTML/CSS']),
			topics: JSON.stringify(['Database', 'API', 'Frontend', 'Backend']),
			githubRepo: 'https://github.com/example/sveltekit-prisma-tutorial',
			demoUrl: 'https://demo.example.com',
			featured: true,
			image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop'
		},
		{
			slug: 2,
			title: 'Master TypeScript: From Basics to Advanced',
			excerpt: 'A comprehensive guide to TypeScript covering everything from basic types to advanced generics and decorators.',
			content: `# Master TypeScript: From Basics to Advanced

## What is TypeScript?

TypeScript is a superset of JavaScript that adds static typing.

## Basic Types

\`\`\`typescript
let name: string = "John";
let age: number = 30;
let isActive: boolean = true;
\`\`\`

## Interfaces

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
}

const user: User = {
  id: 1,
  name: "John Doe",
  email: "john@example.com"
};
\`\`\`

## Generics

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}

const result = identity<string>("Hello");
\`\`\`

## Advanced Types

\`\`\`typescript
type Nullable<T> = T | null;
type ReadOnly<T> = { readonly [P in keyof T]: T[P] };
\`\`\`

## Conclusion

TypeScript provides powerful type safety for your JavaScript applications.`,
			author: 'Emmanuel Keifala',
			authorId: user.id,
			publishedAt: new Date(Date.now() - 86400000).toISOString(),
			readTime: '30 min',
			tags: JSON.stringify(['TypeScript', 'JavaScript', 'Programming']),
			difficulty: 'beginner',
			prerequisites: JSON.stringify(['JavaScript basics']),
			topics: JSON.stringify(['Types', 'Generics', 'Interfaces']),
			githubRepo: 'https://github.com/example/typescript-tutorial',
			featured: false,
			image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop'
		},
		{
			slug: 3,
			title: 'Building RESTful APIs with Node.js and Express',
			excerpt: 'Learn how to create robust RESTful APIs using Node.js, Express, and best practices for API design.',
			content: `# Building RESTful APIs with Node.js and Express

## Introduction

REST APIs are the backbone of modern web applications.

## Setup

\`\`\`bash
npm init -y
npm install express typescript @types/express
\`\`\`

## Creating Your First Route

\`\`\`typescript
import express from 'express';

const app = express();
app.use(express.json());

app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
\`\`\`

## Best Practices

- Use proper HTTP methods
- Version your API
- Implement error handling
- Add authentication
- Document your endpoints

## Conclusion

Building APIs with Express is straightforward and powerful.`,
			author: 'Emmanuel Keifala',
			authorId: user.id,
			publishedAt: new Date(Date.now() - 172800000).toISOString(),
			readTime: '20 min',
			tags: JSON.stringify(['Node.js', 'Express', 'API', 'Backend']),
			difficulty: 'intermediate',
			prerequisites: JSON.stringify(['JavaScript', 'Node.js basics', 'HTTP concepts']),
			topics: JSON.stringify(['REST', 'Express', 'Middleware', 'Routes']),
			githubRepo: 'https://github.com/example/express-api-tutorial',
			featured: false,
			image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop'
		}
	];

	for (const tutorialData of tutorialsData) {
		await prisma.tutorial.upsert({
			where: { slug: tutorialData.slug },
			update: {},
			create: tutorialData
		});
	}

	console.log('Created', tutorialsData.length, 'tutorials');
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
