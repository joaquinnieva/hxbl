// attach to initial iFrame load
var el = document.getElementsByClassName("gameframe")[0];
var muteAllToggle = false;
var autoJoinObserver;
var refreshCycle;
var myNick;

// for kick/ban buttons
var dblDiv = document.createElement('div');
var dblTxt = document.createTextNode('Double click!');
dblDiv.appendChild(dblTxt);
dblDiv.style = 'visibility: hidden; position: fixed; background-color: #0004';

// wait until the game in iFrame loads, then continue
function waitForElement(selector) {
  return new Promise(function(resolve, reject) {
    var element = document.getElementsByClassName("gameframe")[0].contentWindow.document.querySelector(selector);

    if(element) {
      resolve(element);
      return;
    }

    var observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        var nodes = Array.from(mutation.addedNodes);
        for(var node of nodes) {
          if(node.matches && node.matches(selector)) {
            resolve(node);
            return;
          }
        };
      });
    });

    observer.observe(document.getElementsByClassName("gameframe")[0].contentWindow.document, { childList: true, subtree: true });
  });
}

// ---------------------------------------------------------------------------
// Equipo automático, atajos de lado, HUD de Ping/FPS y minimapa
// ---------------------------------------------------------------------------
var haxSettings = {
	haxAutoTeamConfig: false,
	haxPreferredTeam: 'red',
	haxRememberTeam: true,
	haxTeamHotkeysConfig: true,
	haxStatsOverlayConfig: true,
	haxMinimapConfig: true,
	haxTransChatConfig: false,
	haxAlpha: 30,
	haxChatFontSize: 14
};
var haxAutoTeamInterval = null;
var haxStatsTimer = null;
var haxAutoClicking = false;

chrome.storage.local.get(haxSettings, function (items) {
	haxSettings = items;
	if (typeof refreshAutoTeam === 'function') { refreshAutoTeam(); }
	if (typeof refreshTeamHotkeys === 'function') { refreshTeamHotkeys(); }
	if (typeof refreshStatsOverlay === 'function') { refreshStatsOverlay(); }
	if (typeof refreshMinimap === 'function') { refreshMinimap(); }
});
chrome.storage.onChanged.addListener(function (changes) {
	var relevant = false;
	for (var key in changes) {
		if (Object.prototype.hasOwnProperty.call(haxSettings, key)) {
			haxSettings[key] = changes[key].newValue;
			relevant = true;
		}
	}
	if (!relevant) { return; }
	if (changes.haxAutoTeamConfig || changes.haxPreferredTeam || changes.haxRememberTeam) {
		if (typeof refreshAutoTeam === 'function') { refreshAutoTeam(); }
	}
	if (changes.haxTeamHotkeysConfig && typeof refreshTeamHotkeys === 'function') {
		refreshTeamHotkeys();
	}
	if (changes.haxStatsOverlayConfig && typeof refreshStatsOverlay === 'function') {
		refreshStatsOverlay();
	}
	if (changes.haxMinimapConfig && typeof refreshMinimap === 'function') {
		refreshMinimap();
	}
	if (changes.haxTransChatConfig || changes.haxAlpha || changes.haxChatFontSize) {
		if (changes.haxTransChatConfig) {
			try {
				var doc = haxGameDoc();
				var btm = doc.getElementsByClassName('bottom-section')[0];
				var stats = doc.getElementsByClassName('stats-view')[0];
				var input = doc.querySelector('[data-hook="input"]');
				if (changes.haxTransChatConfig.newValue && typeof chatFormat === 'function') {
					chatFormat(btm, stats, input, 'absolute');
				}
				else if (btm) {
					btm.removeAttribute('style');
				}
			} catch (e) { }
		}
		if (typeof haxApplyChatStyle === 'function') { haxApplyChatStyle(); }
	}
});

function haxGameFrame() {
	return document.getElementsByClassName('gameframe')[0];
}

function haxGameDoc() {
	var frame = haxGameFrame();
	try {
		return frame && frame.contentWindow ? frame.contentWindow.document : null;
	} catch (e) {
		return null;
	}
}

function haxApplyChatStyle() {
	var doc = haxGameDoc();
	if (!doc || !doc.head) { return; }
	var style = doc.getElementById('hax-chat-style');
	if (!style) {
		style = doc.createElement('style');
		style.id = 'hax-chat-style';
		doc.head.appendChild(style);
	}
	var rules = [];
	var fontSize = parseInt(haxSettings.haxChatFontSize, 10);
	if (isNaN(fontSize) || fontSize < 8 || fontSize > 24) { fontSize = 14; }

	if (haxSettings.haxTransChatConfig) {
		var alpha = parseInt(haxSettings.haxAlpha, 10);
		if (isNaN(alpha)) { alpha = 30; }
		alpha = Math.max(0, Math.min(100, alpha)) / 100;
		var bg = 'rgba(26,33,37,' + alpha + ')';
		rules.push('.game-view>.bottom-section{background-color:transparent !important;}');
		rules.push('.game-view.chat-bg-full>.bottom-section{background-color:' + bg + ' !important;}');
		rules.push('.chatbox-view-contents{background-color:' + bg + ' !important;}');
		rules.push('.game-view.chat-bg-full .chatbox-view-contents{background-color:transparent !important;}');
		rules.push('.chatbox-view-contents>.input input[type="text"]{background-color:' + bg + ' !important;}');
		rules.push('.stats-view{background:transparent !important;}');
	}
	if (fontSize !== 14) {
		rules.push('.chatbox-view-contents>.log .log-contents p{font-size:' + fontSize + 'px !important;}');
		rules.push('.chatbox-view-contents>.input input[type="text"]{font-size:' + fontSize + 'px !important;}');
		rules.push('.chatbox-view-contents>.autocompletebox{font-size:' + fontSize + 'px !important;}');
	}
	style.textContent = rules.join('\n');
}

function haxNickname() {
	if (myNick) { return myNick; }
	var doc = haxGameDoc();
	try {
		var stored = doc && doc.defaultView ? doc.defaultView.localStorage.getItem('player_name') : null;
		if (stored) { myNick = stored; }
	} catch (e) { }
	return myNick;
}

function haxTeamSelector(team) {
	return team === 'spec' ? '.player-list-view.t-spec' : '.player-list-view.t-' + team;
}

function haxJoinButton(team) {
	var doc = haxGameDoc();
	if (!doc) { return null; }
	var view = doc.querySelector(haxTeamSelector(team));
	return view ? view.querySelector('[data-hook="join-btn"]') : null;
}

function haxPlayerInTeam(team, nick) {
	var doc = haxGameDoc();
	if (!doc || !nick) { return false; }
	var view = doc.querySelector(haxTeamSelector(team));
	if (!view) { return false; }
	var names = view.querySelectorAll('[data-hook="name"]');
	for (var i = 0; i < names.length; i++) {
		if (names[i].textContent.trim() === nick) { return true; }
	}
	return false;
}

function haxJoinTeam(team, automatic) {
	var button = haxJoinButton(team);
	if (button && !button.disabled) {
		haxAutoClicking = !!automatic;
		button.click();
		haxAutoClicking = false;
		return true;
	}
	return false;
}

function haxAttachTeamClickListeners() {
	var doc = haxGameDoc();
	if (!doc) { return; }
	['red', 'blue'].forEach(function (team) {
		var button = haxJoinButton(team);
		if (!button || button.getAttribute('data-hax-team-listener') === '1') { return; }
		button.setAttribute('data-hax-team-listener', '1');
		button.addEventListener('click', function () {
			if (haxAutoClicking || !haxSettings.haxRememberTeam || haxSettings.haxPreferredTeam === 'random') { return; }
			haxSettings.haxPreferredTeam = team;
			chrome.storage.local.set({haxPreferredTeam: team});
		});
	});
}

function haxTryAutoTeam() {
	var doc = haxGameDoc();
	if (!doc || !doc.querySelector('.room-view')) {
		stopAutoTeam();
		return;
	}
	var nick = haxNickname();
	var currentTeam = null;
	if (nick) {
		if (haxPlayerInTeam('red', nick)) { currentTeam = 'red'; }
		else if (haxPlayerInTeam('blue', nick)) { currentTeam = 'blue'; }
	}

	if (currentTeam) { return; }
	if (!haxSettings.haxAutoTeamConfig) { return; }

	var preferred = haxSettings.haxPreferredTeam;
	if (preferred === 'random') {
		preferred = Math.random() < 0.5 ? 'red' : 'blue';
	}
	if (preferred !== 'red' && preferred !== 'blue') { preferred = 'red'; }
	haxJoinTeam(preferred, true);
}

function startAutoTeam() {
	stopAutoTeam();
	haxAutoTeamInterval = setInterval(haxTryAutoTeam, 1000);
	haxTryAutoTeam();
}

function stopAutoTeam() {
	if (haxAutoTeamInterval) {
		clearInterval(haxAutoTeamInterval);
		haxAutoTeamInterval = null;
	}
}

function refreshAutoTeam() {
	if (!haxSettings.haxAutoTeamConfig && !haxSettings.haxRememberTeam) {
		stopAutoTeam();
		return;
	}
	var doc = haxGameDoc();
	if (doc && doc.querySelector('.room-view')) {
		if (!haxAutoTeamInterval) { startAutoTeam(); }
	}
	else {
		stopAutoTeam();
	}
}

function haxTeamHotkeyHandler(event) {
	if (!haxSettings.haxTeamHotkeysConfig) { return; }
	if (event.ctrlKey || event.altKey || event.metaKey) { return; }
	var target = event.target;
	var tag = target && target.tagName ? target.tagName.toLowerCase() : '';
	if (tag === 'input' || tag === 'textarea' || tag === 'select' || (target && target.isContentEditable)) {
		return;
	}
	var team = null;
	if (event.code === 'Digit1' || event.code === 'Numpad1') { team = 'red'; }
	else if (event.code === 'Digit2' || event.code === 'Numpad2') { team = 'blue'; }
	else if (event.code === 'Digit3' || event.code === 'Numpad3') { team = 'spec'; }
	if (!team) { return; }
	var doc = haxGameDoc();
	if (!doc || !doc.querySelector('.room-view')) { return; }
	if (haxJoinTeam(team)) { event.preventDefault(); }
}

function setupTeamHotkeys() {
	var doc = haxGameDoc();
	if (!doc || !doc.documentElement) { return; }
	if (doc.documentElement.getAttribute('data-hax-team-hotkeys') === '1') { return; }
	doc.documentElement.setAttribute('data-hax-team-hotkeys', '1');
	doc.addEventListener('keydown', haxTeamHotkeyHandler, true);
}

function refreshTeamHotkeys() {
	var doc = haxGameDoc();
	if (!haxSettings.haxTeamHotkeysConfig) {
		if (doc && doc.documentElement) {
			doc.removeEventListener('keydown', haxTeamHotkeyHandler, true);
			doc.documentElement.removeAttribute('data-hax-team-hotkeys');
		}
		return;
	}
	setupTeamHotkeys();
}

function haxUpdateStatsOverlay() {
	var doc = haxGameDoc();
	if (!doc) { return; }
	var overlay = doc.getElementById('hax-stats-overlay');
	if (!overlay) { return; }
	if (!haxSettings.haxStatsOverlayConfig) {
		overlay.remove();
		if (haxStatsTimer) { clearInterval(haxStatsTimer); haxStatsTimer = null; }
		return;
	}
	var pingEl = doc.querySelector('.stats-view [data-hook="ping"]');
	var fpsEl = doc.querySelector('.stats-view [data-hook="fps"]');
	var ping = pingEl ? pingEl.textContent.trim() : '';
	var fps = fpsEl ? fpsEl.textContent.trim() : '';
	overlay.textContent = (ping || 'Ping: -') + '\n' + (fps || 'Fps: -');
	overlay.style.display = (ping || fps) ? 'block' : 'none';
}

function setupStatsOverlay() {
	var doc = haxGameDoc();
	if (!doc || !doc.documentElement) { return; }
	if (!haxSettings.haxStatsOverlayConfig) { return; }
	var overlay = doc.getElementById('hax-stats-overlay');
	if (!overlay) {
		overlay = doc.createElement('div');
		overlay.id = 'hax-stats-overlay';
		overlay.style.cssText = 'position:fixed;top:44px;right:8px;z-index:2147483647;background:rgba(0,0,0,.55);color:#fff;font:12px/1.45 Consolas,monospace;padding:4px 8px;border-radius:5px;pointer-events:none;text-shadow:0 1px 2px #000;white-space:pre;';
		doc.documentElement.appendChild(overlay);
	}
	if (!haxStatsTimer) {
		haxStatsTimer = setInterval(haxUpdateStatsOverlay, 1000);
	}
	haxUpdateStatsOverlay();
}

function hideStatsOverlay() {
	var doc = haxGameDoc();
	var overlay = doc ? doc.getElementById('hax-stats-overlay') : null;
	if (overlay) { overlay.remove(); }
	if (haxStatsTimer) { clearInterval(haxStatsTimer); haxStatsTimer = null; }
}

function refreshStatsOverlay() {
	if (!haxSettings.haxStatsOverlayConfig) {
		hideStatsOverlay();
		return;
	}
	setupStatsOverlay();
}

function haxSendMinimapConfig(enabled) {
	var frame = haxGameFrame();
	if (!frame || !frame.contentWindow) { return; }
	try {
		frame.contentWindow.postMessage({
			source: 'haxball-tools',
			type: 'minimap-config',
			enabled: !!enabled,
			width: 180,
			height: 120,
			opacity: 0.85
		}, '*');
	} catch (e) { }
}

function haxMinimapShouldShow() {
	if (!haxSettings.haxMinimapConfig) { return false; }
	var doc = haxGameDoc();
	if (!doc) { return false; }
	return !!(doc.querySelector('.room-view') || doc.querySelector('.game-view') || doc.querySelector('.game-state-view'));
}

function ensureMinimapHook() {
	var frame = haxGameFrame();
	if (!frame || !frame.contentWindow) { return; }
	var doc;
	try { doc = frame.contentWindow.document; } catch (e) { return; }
	if (!doc || !doc.documentElement) { return; }
	if (!haxSettings.haxMinimapConfig) {
		haxSendMinimapConfig(false);
		return;
	}
	var active = haxMinimapShouldShow();
	if (doc.documentElement.getAttribute('data-hax-minimap-installed') === '1') {
		haxSendMinimapConfig(active);
		return;
	}
	if (doc.documentElement.getAttribute('data-hax-minimap-loading') === '1') { return; }
	doc.documentElement.setAttribute('data-hax-minimap-loading', '1');
	var script = doc.createElement('script');
	script.src = chrome.runtime.getURL('js/minimap-hook.js');
	script.dataset.enabled = '0';
	script.dataset.width = '180';
	script.dataset.height = '120';
	script.dataset.opacity = '0.85';
	script.onload = function () {
		doc.documentElement.removeAttribute('data-hax-minimap-loading');
		haxSendMinimapConfig(active);
	};
	script.onerror = function () {
		doc.documentElement.removeAttribute('data-hax-minimap-loading');
		console.log('HaxBall Tools: no se pudo cargar el minimapa');
	};
	(doc.head || doc.documentElement).appendChild(script);
}

function refreshMinimap() {
	if (haxSettings.haxMinimapConfig) { ensureMinimapHook(); }
	else { haxSendMinimapConfig(false); }
}

// chat observer for mute
muted = new Set();
function mutePlayer(name) {
	if (muted.has(name)) {
		muted.delete(name);
	}
	else {
		muted.add(name);
	}
}

// linkify from stackoverflow 1500260
function linkify(text) {
    var urlRegex =/(\b(https?:\/\/|ftp:\/\/|file:\/\/|www\.)[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|])/ig;
    return text.replace(urlRegex, function(url) {
		if (url.startsWith('www.')) { url = 'http://' + url; }
        return '<a href="' + url + '" target="blank">' + url + '</a>';
    });
}

// clicking for zoom
function simulateClick(item) {
  item.dispatchEvent(new PointerEvent('pointerdown', {bubbles: true}));
  item.dispatchEvent(new MouseEvent('mousedown', {bubbles: true}));
  item.dispatchEvent(new PointerEvent('pointerup', {bubbles: true}));
  item.dispatchEvent(new MouseEvent('mouseup', {bubbles: true}));
  item.dispatchEvent(new MouseEvent('mouseout', {bubbles: true}));
  item.dispatchEvent(new MouseEvent('click', {bubbles: true}));
  item.dispatchEvent(new Event('change', {bubbles: true}));
  return true;
}

function changeView(viewIndex) {
	if (5 <= viewIndex <= 8) {
		var gameframe = document.getElementsByClassName('gameframe')[0];
		gameframe.contentWindow.document.querySelector('[data-hook="settings"]').click();
		var viewModeToggle = waitForElement('[data-hook="viewmode"]')
		viewModeToggle.then(function (toggle) {
			toggle.selectedIndex = viewIndex;
			simulateClick(toggle);
			closeBtn = waitForElement('[data-hook="close"]');
			closeBtn.then(function (btn) { btn.click() })
		})
	}
}

function record(gameview = true) {
	var gameframe = document.getElementsByClassName('gameframe')[0];
	if (gameview) {
		gameframe.contentWindow.document.querySelector('[data-hook="menu"]').click();
		var recBtn = waitForElement('[data-hook="rec-btn"]');
		recBtn.then(function (btn) { btn.click() });
		gameframe.contentWindow.document.querySelector('[data-hook="menu"]').click();
	}
	else {
		gameframe.contentWindow.document.querySelector('[data-hook="rec-btn"]').click();
	}
}

chatObserver = new MutationObserver(function(mutations) {
	var candidates = mutations.flatMap(x => Array.from(x.addedNodes)).filter(x => x.tagName == 'P');
	var gameframe = document.documentElement.getElementsByClassName("gameframe")[0];
	var bottomSec = gameframe.contentWindow.document.getElementsByClassName('bottom-section')[0];
	var statSec = gameframe.contentWindow.document.getElementsByClassName('stats-view')[0];
	var chatInput = gameframe.contentWindow.document.querySelector('[data-hook="input"]');
	var chatLog = gameframe.contentWindow.document.querySelector('[data-hook="log"]');

	// i did in fact lag
	statSec.ondblclick = function () {
		var gameframe = document.documentElement.getElementsByClassName("gameframe")[0];
		var c = gameframe.contentWindow.document.getElementsByClassName('graph')[0].firstChild;
		var ctx = c.getContext("2d");
		var imgData = ctx.getImageData(0, 63, 31, 1);
		var hexString = Array.prototype.map.call(new Uint8Array(imgData.data), x => ('00' + x.toString(16)).slice(-2)).join('');

		var chatInput = gameframe.contentWindow.document.querySelector('[data-hook="input"]');
		chatInput.value = statSec.innerText.replace(/\n/g, ' ') + ' Red bars: ' + (hexString.match(/c13535ff/g) ? hexString.match(/c13535ff/g).length : 0);
		gameframe.contentWindow.document.querySelector('[data-hook="send"]').click()
	}
	
	chatCheck = function(chatLine) {
		if ([...muted].filter(x => chatLine.innerText.startsWith(x + ': ')).length > 0) {
			chatLine.hidden = true;
		}
		else if (muteAllToggle && muteExceptions.filter(x => chatLine.innerText.startsWith(x + ': ')) == 0 && chatLine.className != 'notice') {
			chatLine.hidden = true;
		}
		
		if (chatLine.innerText.startsWith('Game start')) {
			toggleChatOpt();
			toggleChatKb();
		}
		
		chrome.storage.local.get({'haxTransChatConfig' : false},
			function (items) {
				if (items.haxTransChatConfig) { 
					if (chatLine.innerText.startsWith('Game start')) {	
						chatFormat(bottomSec,statSec,chatInput,'absolute');
					}
					else if (chatLine.innerText.startsWith('Game stop')) {	
						bottomSec.removeAttribute('style');
					}
				}
		});
		
		chatLine.innerHTML = linkify(chatLine.innerHTML);

		// right click to tag
		chatLine.oncontextmenu = function () {
			if (chatLine.innerText.includes(':')) {
				var chatAuthor = chatLine.innerText.split(':')[0].replace(' ', '_');
				if (chatInput.value !== null) {
					chatInput.value += ' @' + chatAuthor + ' ';
				}
				else {
					chatInput.value = '@' + chatAuthor + ' ';
				}
				chatInput.focus();
				return false;
			}
			else if (chatLine.className === 'notice' && chatLine.innerText.match(noticeRe)) {
				var chatAuthor = chatLine.innerText.match(noticeRe)[0].replace(' ', '_');
				if (chatInput.value !== null) {
					chatInput.value += ' @' + chatAuthor + ' ';
				}
				else {
					chatInput.value = '@' + chatAuthor + ' ';
				}
				chatInput.focus();
				return false;
			}
		}
	}
	candidates.forEach(x => chatCheck(x));
})

// text expansion stuffs
RegExp.escape = function(s) {
    return s.replace(/[-\/\\^$*+!?.()[\]{}]/g, '\\$&');
};

var chatShortcuts;
var chatTimer;
var expandRe;
const emojiRe = new RegExp("(" + RegExp.escape(Object.keys(emojiShortcuts).join("|")) + ")", "g");
const noticeRe = RegExp('.*(?= (has joined|was moved))', 'g');

// main observer to detect changes to views
moduleObserver = new MutationObserver(function(mutations) {
	candidates = mutations.flatMap(x => Array.from(x.addedNodes)).filter(x => x.className);
	if (candidates.length == 1) {
		var tempView = candidates[0].className;
		console.log(tempView);
		switch(true) {
			case tempView == "choose-nickname-view":
				nickWait = waitForElement('[data-hook="input"]');
				nickWait.then(function(nicknameInput) { 
					myNick = nicknameInput.value;
					nicknameInput.addEventListener('input', function () { myNick = nicknameInput.value; });
					muteExceptions = ['humpyhost','Hostinho',myNick];
					})
				
				// addon settings
				addonSettingsPopup('choose-nickname-view');
				el.contentWindow.document.querySelector('h1').parentNode.appendChild(copyright());
				hideStatsOverlay();
				ensureMinimapHook();
				break;
				
			case tempView == "roomlist-view":
				// early exit
				chrome.storage.local.get({'haxSearchConfig' : true, 'haxAutoJoinConfig' : true},
				function (items) {
					if (items.haxSearchConfig) { createSearch(); }
					if (items.haxAutoJoinConfig) { createButton(); }
				});
				
				var gameframe = document.getElementsByClassName('gameframe')[0];
				var changeNickBtn = gameframe.contentWindow.document.querySelector('[data-hook="changenick"]');
				var addonSettingsBtn = document.createElement('button');
				var addonSettingsDiv = document.createElement('div');
				var addonSettingsIcon = document.createElement('i');
				
				addonSettingsIcon.className = 'icon-cog';
				addonSettingsBtn.appendChild(addonSettingsIcon);
				addonSettingsDiv.append('Add-on');
				addonSettingsBtn.appendChild(addonSettingsDiv);
				
				addonSettingsBtn.onclick = function () {
					changeNickBtn.click();
					var addonSettingsOpen = waitForElement('[data-hook="add-on"]');
					addonSettingsOpen.then(function (btn) { btn.click() });
				}
				
				changeNickBtn.parentNode.insertBefore(addonSettingsBtn,changeNickBtn);
				hideStatsOverlay();
				ensureMinimapHook();
				stopAutoTeam();
				break;
				
			case tempView == "game-view":
				muted = new Set();
				muteAllToggle = false;
				stopAutoTeam();
				setupTeamHotkeys();
				ensureMinimapHook();
				setupStatsOverlay();
				haxApplyChatStyle();
				chatWait = waitForElement('[data-hook="log"]');
				chatWait.then(function (chatArea) {
					chatObserver.observe(chatArea, {childList: true, subtree: true});
				});
				
				var gameframe = document.documentElement.getElementsByClassName("gameframe")[0];
				var bottomSec = gameframe.contentWindow.document.getElementsByClassName('bottom-section')[0];
				var statSec = gameframe.contentWindow.document.getElementsByClassName('stats-view')[0];
				var chatInput = gameframe.contentWindow.document.querySelector('[data-hook="input"]');
				chatInput.placeholder = 'Presione la tecla debajo de ESC para alternar ocultar el chat';
				
				chatInput.addEventListener("keypress", chatListener);
				
				chrome.storage.local.get({'haxTransChatConfig' : false},
					function (items) {
						if (items.haxTransChatConfig) { 
							bottomSec.removeAttribute('style');
						}
				});
				
				inGame = waitForElement('.bar-container');
				inGame.then(function () {
					toggleChatOpt();
					toggleChatKb();
					
					chrome.storage.local.get({'haxTransChatConfig' : false},
					function (items) {
						if (items.haxTransChatConfig) { 
							chatFormat(bottomSec,statSec,chatInput,'absolute');
						}
					});
				});
				
				settingsWait = waitForElement('[data-hook="settings"]');
				settingsWait.then(function (settingButton) {
					navBar = document.getElementsByClassName('commandline')[0];
					hideNavBar = document.createElement('button');
					
					chrome.storage.local.get({'haxHideNavConfig' : true}, function (items) {
						if (items.haxHideNavConfig) {
							hideNavBar.innerText = 'Mostrar';
							navBar.style.height = '0px';
						}
						else {
							navBar.setAttribute('id','nothidden'); 
							hideNavBar.innerText = 'Ocultar';
							navBar.style.height = '35px';
						}
					});
					
					hideNavBar.onclick = function () {
						if (navBar.hasAttribute('id')) { 
							navBar.removeAttribute('id','nothidden');
							navBar.style.height = '0px';
							hideNavBar.innerText = 'Mostrar';
							}
						else { 
							navBar.style.height = '35px';
							navBar.setAttribute('id','nothidden'); 
							hideNavBar.innerText = 'Ocultar';
							}
					}
					
					addonSettingsPopup('game-view');
					settingButton.parentNode.appendChild(hideNavBar);
				})
				
				chrome.storage.local.get({'haxMuteConfig' : true}, function (items) {
					if (items.haxMuteConfig) {
						muteAll = document.createElement('button');
						muteAll.style.padding = '5px 10px';
						muteAll.style.width = '80px';
						muteAll.innerText = 'Mute';
						muteAll.onclick = function () { 
							if (muteAllToggle) {
								muteAllToggle = false;
								var chats = gameframe.contentWindow.document.querySelector('[data-hook="log"]').getElementsByTagName('p');
								for (i = 0; i < chats.length; i++) { chats[i].removeAttribute('hidden'); }
								muteAll.innerText = 'Mute';
							}
							else {
								muteAllToggle = true;
								muteAll.innerText = 'Unmute';
							}
						}
					var dividerDiv = document.createElement('div');
					dividerDiv.style = 'width: 5px';
					chatInput.parentNode.appendChild(dividerDiv);
					chatInput.parentNode.insertBefore(muteAll,chatInput);
					}
				});
				
				chrome.storage.local.get({'haxShortcutConfig' : false}, function (items) {
					if (items.haxShortcutConfig) {
						var emojiDoc = document.createElement('button');
						emojiDoc.style.padding = '5px 10px';
						emojiDoc.innerText = '😊';
						emojiDoc.onclick = function () { window.open(chrome.runtime.getURL('emoji_lookup.html'), 'emojiLookup', 'width=250,height=400,top=0,left=0') };
						
						chatInput.parentNode.insertBefore(emojiDoc, chatInput.parentNode.lastChild.previousSibling);
					}
				});
				
			case tempView == "dialog":
				chrome.storage.local.get({'haxMuteConfig' : true}, function (items) {
					if (items.haxMuteConfig) {
						var popupWait = waitForElement('div.dialog');
						popupWait.then(function (popup) {
							var name = popup.firstChild.innerText;
							if (name === 'Add-on Settings') {
								return
							}
							var muteBtn = document.createElement('button');
							muteBtn.className = 'mb';
							popup.insertBefore(muteBtn, popup.lastChild);
							if (muted.has(name)) {
								muteBtn.innerText = 'Unmute';
							}
							else {
								muteBtn.innerText = 'Mute';
							}
							muteBtn.onclick = function () { 
								if (muted.has(name)) {
									muted.delete(name);
									muteBtn.innerText = 'Mute';
									}
								else {
									muted.add(name);
									muteBtn.innerText = 'Unmute';
									}
							}

							// tag stuff start here
							var tagBtn = document.createElement('button');
							tagBtn.className = 'tag';
							tagBtn.innerText = '@Mention'
							popup.insertBefore(tagBtn, popup.lastChild);
							tagBtn.onclick = function() {
								var gameframe = document.getElementsByClassName('gameframe')[0];
								var chatInput = gameframe.contentWindow.document.querySelector('[data-hook="input"]');
								var tagName = name.replace(' ', '_');
								if (chatInput.value !== null) {
									chatInput.value += ' @' + tagName + ' ';
									popup.lastChild.click();
									chatInput.focus();
								}
								else {
									chatInput.value = '@' + tagName + ' ';
									popup.lastChild.click();
									chatInput.focus();
								}
							}
						});}})
				break;
			case Boolean(tempView.match(/^(room-view|player-list-item|notice)/)):				
				// early exit
				var gameframe = document.documentElement.getElementsByClassName("gameframe")[0];
				refreshAutoTeam();
				setupTeamHotkeys();
				ensureMinimapHook();
				haxAttachTeamClickListeners();
				if (tempView.match(/^(player-list-item|notice)/)) { haxTryAutoTeam(); }
				
				if (tempView.startsWith('room-view')) {
					hideStatsOverlay();
					haxApplyChatStyle();
					var bottomSec = gameframe.contentWindow.document.getElementsByClassName('bottom-section')[0];
					var statSec = gameframe.contentWindow.document.getElementsByClassName('stats-view')[0];
					var chatInput = gameframe.contentWindow.document.querySelector('[data-hook="input"]');
					bottomSec.removeAttribute('style');
					gameframe.contentWindow.document.onkeydown = function (f) {
						if (f.code == 'KeyR') {
							chrome.storage.local.get({'haxRecordHotkey' : false},
								function (items) { if (items.haxRecordHotkey) { record(false) }})
						}
					}
				}
				
				chrome.storage.local.get({'haxKickBanConfig' : false}, function (items) {
					if (items.haxKickBanConfig) {
						var players = gameframe.contentWindow.document.querySelectorAll('[class^=player-list-item]');
						var adminStatus = (gameframe.contentWindow.document.querySelector("[class$='view admin']") !== null);
						players.forEach(x => checkForButtons(x, adminStatus));
						gameframe.contentWindow.document.getElementsByTagName('body')[0].appendChild(dblDiv);
					}
				});
				
				// notification funstuff begins!	
				chrome.storage.local.get({'haxNotifConfig' : false}, function (items) {
					if (items.haxNotifConfig) {
						var notifOpt = {type: 'basic', title: 'Haxball All-in-one Tool', 
										message: 'You were moved into a team', iconUrl: 'icon.png'};
						if (tempView.match(/^(player-list-item)/)) {
							playersMoved = mutations.filter(x => x.addedNodes.length > 0 && x.target.parentNode.className.match(/[blue|red]$/));
							if (playersMoved.flatMap(x => Array.from(x.addedNodes)).map(x => x.childNodes[1].innerText).includes(myNick)) {
								chrome.runtime.sendMessage({type: 'team', opt: notifOpt});
								}
							}
						if (tempView == 'notice') {
							var noticeMsgs = mutations.flatMap(x => Array.from(x.addedNodes)).map(x => x.innerText);
							if (noticeMsgs.filter(x => x.startsWith(myNick + ' was moved')).length > 0) {
								chrome.runtime.sendMessage({type: 'team', opt: notifOpt});
							}
						}
				}});
				break;
			case tempView == 'highlight':
				chrome.storage.local.get({'haxNotifConfig' : false}, function (items) {
					if (items.haxNotifConfig) {
						var highlightMsg = candidates[0].innerText;
						var notifOpt = {type: 'basic', title: 'Haxball All-in-one Tool', 
										message: highlightMsg, iconUrl: 'icon.png'};
						chrome.runtime.sendMessage({type: 'highlight', opt: notifOpt});
				}});
				break;
			case tempView == 'game-state-view':
				var gameframe = document.documentElement.getElementsByClassName("gameframe")[0];
				var bottomSec = gameframe.contentWindow.document.getElementsByClassName('bottom-section')[0];
				var statSec = gameframe.contentWindow.document.getElementsByClassName('stats-view')[0];
				var chatInput = gameframe.contentWindow.document.querySelector('[data-hook="input"]');
				
				chrome.storage.local.get({'haxTransChatConfig' : false},
					function (items) {
						if (items.haxTransChatConfig) { 
							chatFormat(bottomSec,statSec,chatInput,'absolute');
						}
				});
				
				// toggle chat visibility
				toggleChatOpt();
				toggleChatKb();
				setupTeamHotkeys();
				ensureMinimapHook();
				setupStatsOverlay();
				haxApplyChatStyle();
				break;
			
			case tempView == 'dialog basic-dialog leave-room-view':
				chrome.storage.local.get({'haxQuickLeaveConfig' : false}, function (items) {
					if (items.haxQuickLeaveConfig) {
						var gameframe = document.documentElement.getElementsByClassName("gameframe")[0];
						gameframe.contentWindow.document.querySelector('[data-hook="leave"]').click()
					}
				});
				break;
			}	
		}
});

// where it all begins for view detection
init = waitForElement("div[class$='view']");
init.then(function(value) {
	currentView = value.parentNode;
	moduleObserver.observe(currentView, {childList: true, subtree: true});
	ensureMinimapHook();
	haxApplyChatStyle();
});
