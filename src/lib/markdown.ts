import { marked } from 'marked';

marked.setOptions({
	gfm: true,
	breaks: true,
});

export function markdownToHtml(markdown: string): string {
	return marked(markdown) as string;
}
