(function () {

	/* Setup */
	var cards = document.querySelectorAll('a.project');
	var DEFAULT_WIDTH = 1280;
	var DEFAULT_HEIGHT = 900;
	var PHONE_WIDTH = 430;
	var VIEW_WIDTH = 640;

	/* Build */
	function build(card) {
		var mode = card.getAttribute('data-preview') || 'live';
		if (mode === 'off') return null;

		var box = document.createElement('span');
		box.className = 'project-preview';
		box.setAttribute('aria-hidden', 'true');

		var img = card.getAttribute('data-preview-img');
		if (img) {
			var pic = document.createElement('img');
			pic.src = img;
			pic.alt = '';
			pic.loading = 'lazy';
			box.appendChild(pic);
			if (mode === 'logo') box.classList.add('is-logo');
		} else {
			var phone = mode === 'phone';
			if (phone) card.classList.add('is-phone');
			var w = parseInt(card.getAttribute('data-preview-width'), 10) || (phone ? PHONE_WIDTH : DEFAULT_WIDTH);
			var frame = document.createElement('iframe');
			frame.width = w;
			frame.height = DEFAULT_HEIGHT;
			frame.style.width = w + 'px';
			frame.style.height = DEFAULT_HEIGHT + 'px';
			frame.tabIndex = -1;
			frame.title = '';
			frame.setAttribute('loading', 'lazy');
			frame.setAttribute('scrolling', 'no');
			frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
			frame.dataset.src = card.getAttribute('data-preview-url') || card.href;
			frame.dataset.w = w;
			frame.dataset.view = Math.min(w, parseInt(card.getAttribute('data-preview-view'), 10) || VIEW_WIDTH);
			box.appendChild(frame);
		}

		var blur = document.createElement('span');
		blur.className = 'project-preview-blur';
		blur.setAttribute('aria-hidden', 'true');

		card.classList.add('has-preview');
		card.appendChild(box);
		card.appendChild(blur);
		return box;
	}

	/* Scale */
	function fit(box) {
		var frame = box.querySelector('iframe');
		if (!frame || !box.clientWidth) return;
		var w = parseInt(frame.dataset.w, 10);
		var s = box.clientWidth / parseInt(frame.dataset.view, 10);
		frame.style.setProperty('--preview-scale', s.toFixed(4));
		frame.style.left = ((box.clientWidth - w * s) / 2).toFixed(1) + 'px';
	}

	/* Load */
	function load(box) {
		var frame = box.querySelector('iframe');
		if (frame && !frame.src) frame.src = frame.dataset.src;
		fit(box);
	}

	var boxes = [];
	Array.prototype.forEach.call(cards, function (card) {
		var box = build(card);
		if (box) boxes.push(box);
	});

	if ('IntersectionObserver' in window) {
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (e) {
				if (e.isIntersecting) { load(e.target); io.unobserve(e.target); }
			});
		}, { rootMargin: '200px' });
		boxes.forEach(function (b) { io.observe(b); });
	} else {
		boxes.forEach(load);
	}

	if ('ResizeObserver' in window) {
		var ro = new ResizeObserver(function (entries) {
			entries.forEach(function (e) { fit(e.target); });
		});
		boxes.forEach(function (b) { ro.observe(b); });
	} else {
		window.addEventListener('resize', function () { boxes.forEach(fit); });
	}

})();
