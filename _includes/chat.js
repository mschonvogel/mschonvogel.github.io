		/* Crisp is heavy, so it loads on the first interaction instead of with the page */
		const loadChat = () => {
			window.$crisp = [];
			window.CRISP_WEBSITE_ID = {{ site.data.page.shared.crisp_website_id | jsonify }};
			window.CRISP_RUNTIME_CONFIG = { locale: {{ page.lang | jsonify }} };
			const script = document.createElement('script');
			script.src = 'https://client.crisp.chat/l.js';
			script.async = true;
			document.head.appendChild(script);
		};
		const interactions = ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart'];
		const startChat = () => {
			for (const name of interactions) removeEventListener(name, startChat);
			loadChat();
		};
		for (const name of interactions) addEventListener(name, startChat, { passive: true });
