# DevLogs - Terminal-Style Developer Blog

A retro terminal-themed developer blog inspired by [devlogs.xyz](https://devlogs.xyz/), built with SvelteKit and custom CSS utilities.

## Features

- **Terminal Aesthetic**: Dark theme with orange (#ffb86c) accents
- **Monospace Typography**: Fira Code and JetBrains Mono fonts throughout
- **Sharp Design**: Zero border-radius for that authentic terminal look
- **Responsive Layout**: Works on all devices
- **Blog System**: Full blog with listings, individual posts, and search
- **Tutorial Section**: Dedicated area for coding tutorials
- **About Page**: Personal/company information
- **No Framework Dependencies**: Custom CSS utilities (no Tailwind runtime)

## Tech Stack

- **Framework**: SvelteKit
- **Language**: TypeScript  
- **Styling**: Custom CSS utilities (Terminal theme)
- **Icons**: Lucide Svelte
- **Build Tool**: Vite

## Color Scheme

- **Background**: `#18181b` (Very dark gray)
- **Foreground**: `#f8f8f2` (Off-white)
- **Primary/Accent**: `#ffb86c` (Orange)
- **Secondary**: `#282a36` (Dark gray)
- **Muted Text**: `#A89984` (Brownish gray)

## Getting Started

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

### Building

To create a production version:

```bash
npm run build
```

You can preview the production build with `npm run preview`.

## Project Structure

```
src/
├── lib/
│   └── components/
│       ├── Header.svelte       # Navigation with search & theme toggle
│       ├── Footer.svelte       # Site footer with links
│       ├── Hero.svelte         # Homepage hero section
│       └── BlogCard.svelte     # Blog post card component
├── routes/
│   ├── +layout.svelte          # Main layout wrapper
│   ├── +page.svelte            # Homepage
│   ├── blog/
│   │   ├── +page.svelte        # Blog listing
│   │   └── [id]/
│   │       └── +page.svelte    # Individual blog post
│   ├── tutorials/
│   │   └── +page.svelte        # Tutorials listing
│   └── about/
│       └── +page.svelte        # About page
├── app.css                     # Main styles & theme
├── utilities.css               # CSS utility classes
└── app.html                    # HTML template
```

## Customization

### Change Colors

Edit the CSS variables in `src/app.css`:

```css
:root {
  --background: #18181b;
  --foreground: #f8f8f2;
  --primary: #ffb86c;
  /* ... */
}
```

### Add Blog Posts

Blog posts are currently hardcoded in the components. To add a CMS:
1. Install a headless CMS (Sanity, Contentful, etc.)
2. Update `+page.ts` files to fetch data
3. Replace hardcoded content with CMS data

## License

MIT

---

Built with ❤️ using SvelteKit
