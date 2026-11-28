// Minimapa para HaxBall Tools.
// Se inyecta en el mundo principal del iframe del juego para poder leer el
// canvas y el JSON del estadio. No usa APIs de la extensión.
(function () {
	if (window.__haxMinimapInstalled) { return; }
	window.__haxMinimapInstalled = true;
	if (document.documentElement) {
		document.documentElement.setAttribute('data-hax-minimap-installed', '1');
	}

	var script = document.currentScript;
	var config = {
		enabled: !script || script.dataset.enabled !== '0',
		width: parseInt((script && script.dataset.width) || '180', 10) || 180,
		height: parseInt((script && script.dataset.height) || '120', 10) || 120,
		opacity: parseFloat((script && script.dataset.opacity) || '0.85')
	};
	if (isNaN(config.opacity)) { config.opacity = 0.85; }

	var DPR = Math.min(window.devicePixelRatio || 1, 2);
	var canvas = null;
	var ctx = null;
	var stadium = null;
	var staticSegments = [];
	var staticGoals = [];
	var staticDiscs = [];
	var dynamicSegments = new Map();
	var dynamicBounds = null;
	var circles = new Map();
	var lastCircles = [];
	var frameCount = 0;
	var drawing = false;

	function isMainCanvas(c) {
		return c && c.id !== 'hax-minimap' && c.width >= 200 && c.height >= 120;
	}

	function isWorldTransform(m) {
		return !(m.a === 1 && m.b === 0 && m.c === 0 && m.d === 1 && m.e === 0 && m.f === 0);
	}

	function colorOf(style) {
		if (typeof style === 'string' && style !== 'rgba(0, 0, 0, 0)' && style !== 'transparent') {
			return style;
		}
		return null;
	}

	function patchJSON5() {
		if (!window.JSON5 || window.JSON5.__haxMinimapPatched) {
			return !!window.JSON5;
		}
		try {
			var original = window.JSON5.parse;
			window.JSON5.parse = function () {
				var result = original.apply(this, arguments);
				try {
					if (
						result &&
						typeof result.width === 'number' &&
						typeof result.height === 'number' &&
						Array.isArray(result.vertexes) &&
						Array.isArray(result.segments)
					) {
						setStadium(result);
					}
				} catch (e) { }
				return result;
			};
			window.JSON5.__haxMinimapPatched = true;
		} catch (e) { }
		return true;
	}

	function setStadium(data) {
		stadium = data;
		staticSegments = [];
		staticGoals = [];
		staticDiscs = [];
		dynamicSegments.clear();
		var vertexes = data.vertexes || [];
		var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

		function expand(x, y) {
			if (typeof x !== 'number' || typeof y !== 'number') { return; }
			minX = Math.min(minX, x);
			maxX = Math.max(maxX, x);
			minY = Math.min(minY, y);
			maxY = Math.max(maxY, y);
		}

		vertexes.forEach(function (v) {
			expand(v.x, v.y);
		});
		(data.segments || []).forEach(function (s) {
			var a = vertexes[s.v0];
			var b = vertexes[s.v1];
			if (a && b) {
				staticSegments.push([a.x, a.y, b.x, b.y]);
			}
		});
		(data.goals || []).forEach(function (g) {
			if (g && g.p0 && g.p1) {
				staticGoals.push([g.p0[0], g.p0[1], g.p1[0], g.p1[1], g.team]);
				expand(g.p0[0], g.p0[1]);
				expand(g.p1[0], g.p1[1]);
			}
		});
		(data.discs || []).forEach(function (d) {
			if (d && d.pos) {
				staticDiscs.push({x: d.pos[0], y: d.pos[1], r: d.radius || 10});
				expand(d.pos[0], d.pos[1]);
			}
		});

		if (!isFinite(minX)) {
			var w = (data.width || 800) / 2;
			var h = (data.height || 400) / 2;
			minX = -w; maxX = w; minY = -h; maxY = h;
		}
		var pad = Math.max((maxX - minX) * 0.03, 20);
		dynamicBounds = {
			minX: minX - pad,
			maxX: maxX + pad,
			minY: minY - pad,
			maxY: maxY + pad
		};
	}

	function addDynamicSegment(x1, y1, x2, y2) {
		var dx = x2 - x1;
		var dy = y2 - y1;
		if (dx * dx + dy * dy < 1600) { return; }
		if (Math.abs(x1) > 20000 || Math.abs(y1) > 20000 || Math.abs(x2) > 20000 || Math.abs(y2) > 20000) {
			return;
		}
		var key = Math.round(x1) + ',' + Math.round(y1) + ',' + Math.round(x2) + ',' + Math.round(y2);
		if (dynamicSegments.has(key)) { return; }
		dynamicSegments.set(key, [x1, y1, x2, y2]);
		if (!dynamicBounds) {
			dynamicBounds = {minX: x1, maxX: x1, minY: y1, maxY: y1};
		}
		dynamicBounds.minX = Math.min(dynamicBounds.minX, x1, x2);
		dynamicBounds.maxX = Math.max(dynamicBounds.maxX, x1, x2);
		dynamicBounds.minY = Math.min(dynamicBounds.minY, y1, y2);
		dynamicBounds.maxY = Math.max(dynamicBounds.maxY, y1, y2);
	}

	var proto = window.CanvasRenderingContext2D && window.CanvasRenderingContext2D.prototype;
	if (proto && !proto.__haxMinimapHooked) {
		proto.__haxMinimapHooked = true;
		var originalArc = proto.arc;
		var originalMoveTo = proto.moveTo;
		var originalLineTo = proto.lineTo;
		var lastPoint = new WeakMap();

		proto.arc = function (x, y, r) {
			try {
				if (config.enabled && isMainCanvas(this.canvas) && isWorldTransform(this.getTransform()) && r >= 4 && r <= 40) {
					var color = colorOf(this.fillStyle);
					var key = Math.round(x) + ',' + Math.round(y) + ',' + Math.round(r) + ',' + (color || '');
					circles.set(key, {x: x, y: y, r: r, color: color || '#ffffff'});
				}
			} catch (e) { }
			return originalArc.apply(this, arguments);
		};

		proto.moveTo = function (x, y) {
			try {
				if (config.enabled && isMainCanvas(this.canvas) && isWorldTransform(this.getTransform())) {
					lastPoint.set(this, [x, y]);
				}
			} catch (e) { }
			return originalMoveTo.apply(this, arguments);
		};

		proto.lineTo = function (x, y) {
			try {
				var from = lastPoint.get(this);
				if (from && config.enabled && isMainCanvas(this.canvas) && isWorldTransform(this.getTransform()) && this.lineWidth >= 2) {
					addDynamicSegment(from[0], from[1], x, y);
				}
			} catch (e) { }
			lastPoint.set(this, [x, y]);
			return originalLineTo.apply(this, arguments);
		};
	}

	function createCanvas() {
		if (canvas || !document.documentElement) { return; }
		canvas = document.createElement('canvas');
		canvas.id = 'hax-minimap';
		canvas.style.cssText = 'position:fixed;left:10px;top:10px;z-index:2147483647;' +
			'width:' + config.width + 'px;height:' + config.height + 'px;' +
			'border:1px solid rgba(255,255,255,.45);border-radius:6px;' +
			'background:rgba(10,20,15,.65);box-shadow:0 2px 10px rgba(0,0,0,.45);' +
			'pointer-events:none;';
		canvas.width = Math.round(config.width * DPR);
		canvas.height = Math.round(config.height * DPR);
		document.documentElement.appendChild(canvas);
		ctx = canvas.getContext('2d');
	}

	function removeCanvas() {
		if (canvas && canvas.parentNode) { canvas.parentNode.removeChild(canvas); }
		canvas = null;
		ctx = null;
	}

	function resizeCanvas() {
		if (!canvas) { return; }
		canvas.style.width = config.width + 'px';
		canvas.style.height = config.height + 'px';
		canvas.width = Math.round(config.width * DPR);
		canvas.height = Math.round(config.height * DPR);
		ctx = canvas.getContext('2d');
	}

	function draw() {
		if (!ctx || !canvas) { return; }
		var w = config.width;
		var h = config.height;
		ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
		ctx.clearRect(0, 0, w, h);
		ctx.fillStyle = 'rgba(10,20,15,' + config.opacity + ')';
		ctx.fillRect(0, 0, w, h);

		if (!dynamicBounds) {
			ctx.fillStyle = 'rgba(255,255,255,.65)';
			ctx.font = '10px sans-serif';
			ctx.textAlign = 'center';
			ctx.fillText('Esperando mapa...', w / 2, h / 2);
			return;
		}

		var pad = 7;
		var sx = (w - pad * 2) / (dynamicBounds.maxX - dynamicBounds.minX);
		var sy = (h - pad * 2) / (dynamicBounds.maxY - dynamicBounds.minY);
		var scale = Math.min(sx, sy);
		var ox = w / 2 - scale * (dynamicBounds.minX + dynamicBounds.maxX) / 2;
		var oy = h / 2 - scale * (dynamicBounds.minY + dynamicBounds.maxY) / 2;

		function tx(x) { return ox + x * scale; }
		function ty(y) { return oy + y * scale; }

		if (staticSegments.length > 0) {
			ctx.strokeStyle = 'rgba(220,240,220,.8)';
			ctx.lineWidth = 1.2;
			ctx.beginPath();
			staticSegments.forEach(function (s) {
				ctx.moveTo(tx(s[0]), ty(s[1]));
				ctx.lineTo(tx(s[2]), ty(s[3]));
			});
			ctx.stroke();

			ctx.lineWidth = 1.6;
			staticGoals.forEach(function (g) {
				ctx.strokeStyle = g[4] === 'red' ? '#e15545' : (g[4] === 'blue' ? '#3f8fe0' : '#ffffff');
				ctx.beginPath();
				ctx.moveTo(tx(g[0]), ty(g[1]));
				ctx.lineTo(tx(g[2]), ty(g[3]));
				ctx.stroke();
			});

			ctx.fillStyle = 'rgba(180,180,180,.75)';
			staticDiscs.forEach(function (d) {
				ctx.beginPath();
				ctx.arc(tx(d.x), ty(d.y), Math.max(1.5, d.r * scale), 0, Math.PI * 2);
				ctx.fill();
			});
		}
		else {
			ctx.strokeStyle = 'rgba(210,235,210,.7)';
			ctx.lineWidth = 1;
			ctx.beginPath();
			dynamicSegments.forEach(function (s) {
				ctx.moveTo(tx(s[0]), ty(s[1]));
				ctx.lineTo(tx(s[2]), ty(s[3]));
			});
			ctx.stroke();
		}

		lastCircles.forEach(function (c) {
			ctx.beginPath();
			ctx.fillStyle = c.color || '#ffffff';
			ctx.arc(tx(c.x), ty(c.y), Math.max(1.8, c.r * scale), 0, Math.PI * 2);
			ctx.fill();
		});

		ctx.strokeStyle = 'rgba(255,255,255,.25)';
		ctx.lineWidth = 1;
		ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
	}

	function loop() {
		window.requestAnimationFrame(loop);
		if (!config.enabled || !ctx) { return; }
		if (circles.size > 0) {
			lastCircles = Array.from(circles.values());
			circles.clear();
		}
		frameCount++;
		if (frameCount % 2 === 0) { draw(); }
	}

	function applyConfig() {
		if (config.enabled) {
			createCanvas();
			if (canvas) { resizeCanvas(); }
		}
		else {
			removeCanvas();
		}
	}

	window.addEventListener('message', function (event) {
		var data = event.data;
		if (!data || data.source !== 'haxball-tools' || data.type !== 'minimap-config') { return; }
		if (typeof data.enabled === 'boolean') { config.enabled = data.enabled; }
		if (typeof data.width === 'number' && data.width >= 100 && data.width <= 400) { config.width = data.width; }
		if (typeof data.height === 'number' && data.height >= 80 && data.height <= 300) { config.height = data.height; }
		if (typeof data.opacity === 'number' && data.opacity >= 0.1 && data.opacity <= 1) { config.opacity = data.opacity; }
		applyConfig();
	});

	function tryPatch() {
		if (patchJSON5()) { return; }
		window.setTimeout(tryPatch, 200);
	}
	tryPatch();

	applyConfig();
	if (!drawing) {
		drawing = true;
		window.requestAnimationFrame(loop);
	}
})();
