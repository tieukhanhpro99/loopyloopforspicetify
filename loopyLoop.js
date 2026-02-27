// NAME: Loopy loop
// AUTHOR: khanhas
// VERSION: 0.3
// DESCRIPTION: Simple tool to help you practice hitting that note right. Right click at process bar to open up menu.

/// <reference path="../globals.d.ts" />

(function LoopyLoop() {
	const bar = document.querySelector(".playback-bar");
	if (!(bar && Spicetify.Player)) {
		setTimeout(LoopyLoop, 100);
		return;
	}

	// Target the inner progress bar element for correct % positioning
	const progressBar =
		bar.querySelector('.progress-bar[data-testid="progress-bar"]') ||
		bar.querySelector('[data-testid="playback-progressbar"]') ||
		bar;

	const style = document.createElement("style");
	style.innerHTML = `
#loopy-loop-start, #loopy-loop-end {
    position: absolute;
    font-weight: bolder;
    font-size: 15px;
    top: -7px;
    pointer-events: none;
    z-index: 10;
    color: var(--spice-text, #fff);
}
#loopy-context-menu {
    z-index: 9999;
}
#loopy-context-menu ul {
    background: var(--spice-card, #282828);
    border-radius: 4px;
    padding: 4px 0;
    min-width: 160px;
    box-shadow: 0 4px 16px rgba(0,0,0,.4);
    list-style: none;
    margin: 0;
}
#loopy-context-menu li {
    padding: 10px 16px;
    cursor: pointer;
    color: var(--spice-text, #fff);
    font-size: 14px;
    list-style: none;
}
#loopy-context-menu li:hover {
    background: rgba(255,255,255,.1);
}
`;

	const startMark = document.createElement("div");
	startMark.id = "loopy-loop-start";
	startMark.innerText = "[";
	startMark.style.position = "absolute";
	startMark.hidden = true;

	const endMark = document.createElement("div");
	endMark.id = "loopy-loop-end";
	endMark.innerText = "]";
	endMark.style.position = "absolute";
	endMark.hidden = true;

	progressBar.append(style);
	progressBar.append(startMark);
	progressBar.append(endMark);

	let start = null;
	let end = null;
	let mouseOnBarPercent = 0.0;

	function drawOnBar() {
		if (start === null && end === null) {
			startMark.hidden = endMark.hidden = true;
			return;
		}
		startMark.hidden = endMark.hidden = false;
		startMark.style.left = `${start * 100}%`;
		endMark.style.left = `${end * 100}%`;
	}

	function reset() {
		start = null;
		end = null;
		drawOnBar();
	}

	let debouncing = 0;
	Spicetify.Player.addEventListener("onprogress", (event) => {
		if (start != null && end != null) {
			if (debouncing) {
				if (event.timeStamp - debouncing > 1000) {
					debouncing = 0;
				}
				return;
			}
			const percent = Spicetify.Player.getProgressPercent();
			if (percent > end || percent < start) {
				debouncing = event.timeStamp;
				Spicetify.Player.seek(start * Spicetify.Player.getDuration());
				return;
			}
		}
	});

	Spicetify.Player.addEventListener("songchange", reset);

	function createMenuItem(title, callback) {
		const li = document.createElement("li");
		li.textContent = title;
		li.addEventListener("click", (e) => {
			e.stopPropagation();
			contextMenu.hidden = true;
			callback?.();
		});
		return li;
	}

	const startBtn = createMenuItem("Set start", () => {
		start = mouseOnBarPercent;
		if (end === null || start > end) end = 0.99;
		drawOnBar();
	});
	const endBtn = createMenuItem("Set end", () => {
		end = mouseOnBarPercent;
		if (start === null || end < start) start = 0;
		drawOnBar();
	});
	const resetBtn = createMenuItem("Reset", reset);

	const contextMenu = document.createElement("div");
	contextMenu.id = "loopy-context-menu";
	contextMenu.style.position = "absolute";
	const ul = document.createElement("ul");
	ul.append(startBtn, endBtn, resetBtn);
	contextMenu.append(ul);
	document.body.append(contextMenu);
	contextMenu.hidden = true;

	window.addEventListener("click", () => {
		contextMenu.hidden = true;
	});

	bar.addEventListener("contextmenu", (event) => {
		// Use the actual inner progress bar for correct coordinate calculation
		const innerBar =
			bar.querySelector(".x-progressBar-progressBarBg") ||
			bar.querySelector('.progress-bar[data-testid="progress-bar"]') ||
			progressBar;
		const { x, width } = innerBar.getBoundingClientRect();
		mouseOnBarPercent = Math.max(0, Math.min(1, (event.clientX - x) / width));
		const menuHeight = contextMenu.getBoundingClientRect().height || 100;
		contextMenu.style.transform = `translate(${event.clientX}px,${event.clientY - menuHeight}px)`;
		contextMenu.hidden = false;
		event.preventDefault();
		event.stopPropagation();
	});
})();
