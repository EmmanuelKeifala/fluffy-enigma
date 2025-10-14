// Obfuscated easter egg system
export function initEasterEggs() {
	if (typeof window === 'undefined') return;

	// Konami Code Easter Egg
	const k = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // up up down down left right left right B A
	let kp = 0;

	document.addEventListener('keydown', (e) => {
		if (e.keyCode === k[kp]) {
			kp++;
			if (kp === k.length) {
				activateKonami();
				kp = 0;
			}
		} else {
			kp = 0;
		}
	});

	// Secret console messages
	const s = [
		'%c🎮 Konami Code Unlocked! ',
		'%c💎 You found a secret! ',
		'%c🚀 emlogs v1.337 ',
		'%c👾 Easter Egg Hunter Detected '
	];
	
	console.log(
		'%c' + atob('4pa8IOKWhOKWiOKWiOKWiOKWiOKWiOKWiOKWiOKWiOKWiCDilojilojilojilojilojilojilojilZcg4paI4paI4paI4paI4paI4pWXIOKWiOKWiOKWiOKWiOKWiOKWiOKWiOKWiOKVlyDilojilojilojilojilojilojilojilZcg4paI4paI4paI4paI4paI4paI4paI4paI4pWX4paI4paI4pWXICDilojilojilZfilojilojilojilojilojilojilojilZcg') +
		'\n%c' + atob('4paI4paI4pWU4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWd4paI4paI4pWU4pWQ4pWQ4pWQ4pWQ4pWdIOKWiOKWiOKVlOKVkOKVkOKWiOKWiOKVl+KWiOKWiOKVlOKVkOKVkOKVkOKVkOKVkOKVneKWiOKWiOKVlOKVkOKVkOKVkOKVkOKVneKVmuKVkOKVkOKVkOKVkOKVkOKVkOKWiOKWiOKVl+KWiOKWiOKVkuKVkCDilojilojilZHilojilojilZTilZDilZDilZDilZDilZ0g') +
		'\n%c' + atob('4paI4paI4paI4paI4paI4pWXICDilILilojilojilojilojilojilZcgICDilojilojilojilojilojilojilZTilZ3ilojilojilZEgICAgICDilojilojilojilojilojilZcgICDilIIgICDilojilojilZHilojilojilZEgICAgIOKWiOKWiOKWiOKWiOKWiOKVlyAg') +
		'\n%c' + atob('4paI4paI4pWU4pWQ4pWQ4pWdICDilILilojilojilZTilZDilZDilZ0gICDilojilojilZTilZDilZDilojilojilZfilojilojilZEgICAgICDilojilojilZTilZDilZDilZ0gICDilIIgICDilojilojilZHilojilojilZEgICAgIOKWiOKWiOKVlOKVkOKVkOKVnSAg') +
		'\n%c' + atob('4paI4paI4paI4paI4paI4paI4paI4pWX4paI4paI4paI4paI4paI4paI4paI4pWX4paI4paI4pWRICDilojilojilZHilojilojilojilojilojilojilojilZfilojilojilojilojilojilojilojilZfilojilojilZEgIOKWiOKWiOKVl+KWiOKWiOKVkSDilojilojilZfilojilojilojilojilojilojilojilZc='),
		'color: #39d353; font-weight: bold; font-size: 10px; font-family: monospace;',
		'color: #39d353; font-weight: bold; font-size: 10px; font-family: monospace;',
		'color: #39d353; font-weight: bold; font-size: 10px; font-family: monospace;',
		'color: #39d353; font-weight: bold; font-size: 10px; font-family: monospace;',
		'color: #39d353; font-weight: bold; font-size: 10px; font-family: monospace;'
	);

	console.log('%c🎯 Secret Commands Available:', 'color: #58a6ff; font-size: 14px; font-weight: bold;');
	console.log('%c→ Type "help()" in console for hints', 'color: #8b949e; font-size: 12px;');
	console.log('%c→ Try the Konami Code: ↑↑↓↓←→←→BA', 'color: #8b949e; font-size: 12px;');
	console.log('%c→ Click logo 5 times or Shift+Shift for admin', 'color: #8b949e; font-size: 12px;');

	// Make secret functions available
	(window as any).help = () => {
		console.clear();
		console.log('%c🔍 SECRET COMMANDS:', 'color: #39d353; font-size: 16px; font-weight: bold;');
		console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #30363d;');
		console.log('%cmatrix()      %c- Enter the Matrix', 'color: #58a6ff; font-weight: bold;', 'color: #8b949e;');
		console.log('%chack()        %c- Hacker mode activated', 'color: #58a6ff; font-weight: bold;', 'color: #8b949e;');
		console.log('%crainbow()     %c- Rainbow mode', 'color: #58a6ff; font-weight: bold;', 'color: #8b949e;');
		console.log('%csecret()      %c- Show hidden paths', 'color: #58a6ff; font-weight: bold;', 'color: #8b949e;');
		console.log('%ccredits()     %c- View credits', 'color: #58a6ff; font-weight: bold;', 'color: #8b949e;');
		console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #30363d;');
	};

	(window as any).matrix = () => {
		document.body.classList.add('matrix-mode');
		const style = document.createElement('style');
		style.innerHTML = `
			.matrix-mode { animation: hueRotate 5s infinite linear; }
			@keyframes hueRotate { 0% { filter: hue-rotate(0deg); } 100% { filter: hue-rotate(360deg); } }
		`;
		document.head.appendChild(style);
		console.log('%cWelcome to the Matrix... 🟢', 'color: #00ff00; font-size: 20px; font-weight: bold;');
		setTimeout(() => {
			document.body.classList.remove('matrix-mode');
			style.remove();
		}, 10000);
	};

	(window as any).hack = () => {
		const msgs = [
			'Initializing hack sequence...',
			'[▓▓▓▓▓▓░░░░] 60%',
			'[▓▓▓▓▓▓▓▓▓░] 90%',
			'[▓▓▓▓▓▓▓▓▓▓] 100%',
			'✓ Access granted to emlogs mainframe',
			'✓ Bypassing firewall...',
			'✓ Decrypting admin passwords...',
			'Just kidding! Go to /admin/login 😄'
		];
		
		let i = 0;
		const interval = setInterval(() => {
			if (i < msgs.length) {
				console.log(`%c${msgs[i]}`, 'color: #00ff00; font-family: monospace;');
				i++;
			} else {
				clearInterval(interval);
			}
		}, 500);
	};

	(window as any).rainbow = () => {
		const rainbowStyle = document.createElement('style');
		rainbowStyle.innerHTML = `
			* { animation: rainbow 2s linear infinite !important; }
			@keyframes rainbow { 
				0% { filter: hue-rotate(0deg); }
				100% { filter: hue-rotate(360deg); }
			}
		`;
		document.head.appendChild(rainbowStyle);
		console.log('%c🌈 RAINBOW MODE ACTIVATED! 🌈', 'color: #ff0000; font-size: 20px; font-weight: bold;');
		console.log('%cRefresh page to disable', 'color: #8b949e;');
	};

	(window as any).secret = () => {
		console.log('%c🗝️  SECRET PATHS REVEALED:', 'color: #39d353; font-size: 16px; font-weight: bold;');
		console.log('%c/admin/login       %c- Admin panel', 'color: #58a6ff;', 'color: #8b949e;');
		console.log('%c/bookmarks         %c- Your saved posts', 'color: #58a6ff;', 'color: #8b949e;');
		console.log('%cnpx prisma studio  %c- View database', 'color: #58a6ff;', 'color: #8b949e;');
	};

	(window as any).credits = () => {
		console.log(
			'%c' + atob('4pqh77iPIEJ1aWx0IHdpdGggbG92ZSBieSBFbW1hbnVlbCBLZWlmYWxhIOKdpO+4jw=='),
			'color: #39d353; font-size: 16px; font-weight: bold;'
		);
		console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #30363d;');
		console.log('%cStack:', 'color: #58a6ff; font-weight: bold;');
		console.log('  • SvelteKit 2.0');
		console.log('  • TypeScript');
		console.log('  • Tailwind CSS');
		console.log('  • Prisma + SQLite');
		console.log('  • Vite');
		console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #30363d;');
		console.log('%c🐙 GitHub: github.com/EmmanuelKeifala', 'color: #8b949e;');
	};
}

function activateKonami() {
	// Create confetti effect
	const c = document.createElement('div');
	c.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
	document.body.appendChild(c);

	for (let i = 0; i < 100; i++) {
		const confetti = document.createElement('div');
		confetti.innerHTML = ['🎉', '🎊', '✨', '💎', '🚀', '⭐'][Math.floor(Math.random() * 6)];
		confetti.style.cssText = `position:absolute;top:-50px;left:${Math.random() * 100}%;font-size:${
			20 + Math.random() * 30
		}px;animation:fall ${2 + Math.random() * 3}s linear forwards;`;
		c.appendChild(confetti);
	}

	const style = document.createElement('style');
	style.innerHTML = '@keyframes fall{to{transform:translateY(100vh) rotate(360deg);opacity:0;}}';
	document.head.appendChild(style);

	console.log(
		'%c🎮 KONAMI CODE ACTIVATED! 🎮',
		'color: #ff0000; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);'
	);
	console.log('%c🏆 Achievement Unlocked: Easter Egg Hunter', 'color: #ffd700; font-size: 16px;');

	setTimeout(() => c.remove(), 5000);

	// Play success sound (if available)
	try {
		const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBjGH0fPTgjMGHm7A7+OZSBAYV6vn77BdGAU+leHsxG4iBS+C0O/XiTcFGmW77OydTAoKT6bd8bJeHgU2jNXvz3knBihzxe/cmEEJFFuz6OyoVRQKRp/g8r1tIAYxh9Hz04U0Bh5uwO/jmUgQGFer5++xXhgFPpXh7MRuIgUvgtDv14k3BRpluvLsm00KCk+m3fGyXh4FNozV789uJwYoc8Xv3JhBCRRbs+jsqFUUCkaf4PK9bSAGMYfR89OFNAYebs');
	} catch (e) {}
}
