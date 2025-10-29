/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        terminalAccent: '#39d353',
        githubGreen: '#39d353',
        githubBlue: '#58a6ff',
        githubBg: '#0d1117',
        githubCard: '#161b22',
        githubBorder: '#30363d',
        githubText: '#c9d1d9',
        githubMuted: '#8b949e',
      },
      fontFamily: {
        mono: ['FiraCode Nerd Font', 'Fira Code', 'JetBrains Mono', 'Hack', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '0',
        'none': '0',
        'sm': '0',
        'md': '0',
        'lg': '.5rem',
        'xl': '.75rem',
        '2xl': '1rem',
        'full': '9999px',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: 'inherit',
            a: {
              color: '#58a6ff',
              '&:hover': {
                color: '#79b8ff',
              },
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
