		/* Large screenshots: arrow keys and swipes go to the previous or next one of the same project */
		const step = (open, by) => {
			const all = [...open.parentElement.querySelectorAll('.large')];
			return all[(all.indexOf(open) + by + all.length) % all.length];
		};
		const go = (open, by) => {
			const next = step(open, by);
			/* Focus its thumbnail first, so closing returns there */
			open.hidePopover();
			document.querySelector(`.shot[popovertarget="${next.id}"]`).focus({ preventScroll: true });
			next.showPopover();
		};
		addEventListener('keydown', event => {
			const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
			const open = by && document.querySelector('.large:popover-open');
			if (!open || event.altKey || event.ctrlKey || event.metaKey) return;
			event.preventDefault();
			go(open, by);
		});
		for (const large of document.querySelectorAll('.large')) {
			let start;
			large.addEventListener('touchstart', event => {
				const zoomed = window.visualViewport && visualViewport.scale > 1.01;
				start = event.touches.length === 1 && !zoomed ? event.touches[0] : null;
			}, { passive: true });
			large.addEventListener('touchend', event => {
				if (!start) return;
				const x = event.changedTouches[0].clientX - start.clientX;
				const y = event.changedTouches[0].clientY - start.clientY;
				start = null;
				if (Math.abs(x) < 40 || Math.abs(x) < Math.abs(y) * 1.5) return;
				if (event.cancelable) event.preventDefault();
				go(large, x < 0 ? 1 : -1);
			});
			/* Load the neighbours early */
			large.addEventListener('toggle', event => {
				if (event.newState === 'open') for (const by of [-1, 1]) step(large, by).querySelector('img').loading = 'eager';
			});
		}
