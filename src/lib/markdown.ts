import { marked } from 'marked';
import type { Tokens } from 'marked';

const renderer = new marked.Renderer();

renderer.code = (code: Tokens.Code) => {
	const language = code.lang || 'plaintext';
	const escaped = code.text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
	
	return `<pre class="code-block"><code class="language-${language}" data-lang="${language}">${escaped}</code></pre>`;
};

renderer.heading = (heading: Tokens.Heading) => {
	const id = heading.text.toLowerCase().replace(/[^\w]+/g, '-');
	return `<h${heading.depth} id="${id}">${heading.text}</h${heading.depth}>`;
};

renderer.link = (link: Tokens.Link) => {
	const titleAttr = link.title ? ` title="${link.title}"` : '';
	const isExternal = link.href.startsWith('http') || link.href.startsWith('//');
	const externalAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
	return `<a href="${link.href}"${titleAttr}${externalAttrs}>${link.text}</a>`;
};

marked.setOptions({
	gfm: true,
	breaks: true,
	renderer
});

export function markdownToHtml(markdown: string): string {
	return marked(markdown) as string;
}
