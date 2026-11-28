function addonSettingsPopup(currentView) {
	var addonSettings = document.createElement('div');
	addonSettings.className = 'dialog settings-view';
	addonSettings.style.display = 'none';
	addonSettings.style.maxHeight = '70vh';
	addonSettings.style.overflowY = 'auto';

	var addonSettingsHeader = document.createElement('h1');
	addonSettingsHeader.innerText = 'HaxBall Tools';
	addonSettings.appendChild(addonSettingsHeader);

	var addonSettingsClose = document.createElement('button')
	addonSettingsClose.innerText = 'Cerrar';
	addonSettings.appendChild(addonSettingsClose);
	
	var addonSettingsOpen = document.createElement('button');
	addonSettingsOpen.innerText = 'Add-ons';
	addonSettingsOpen.setAttribute('data-hook','add-on');
	
	// thing for transparency selection
	var sliderDiv = document.createElement('div');
	sliderDiv.align = 'center';
	
	var sliderOutput = document.createElement('output');
	sliderOutput.id = 'sliderAmt';
	
	var sliderInput = document.createElement('input');
	sliderInput.type = 'range';
	sliderInput.id = 'myTrans';
	sliderInput.min = 0;
	sliderInput.max = 100;
	sliderInput.step = 5;
	
	sliderOutput.value = '30%';
	chrome.storage.local.get({'haxAlpha' : 30},
		function (items) {
			sliderInput.value = items.haxAlpha;
			sliderOutput.value = items.haxAlpha + '%';
		});
	sliderInput.oninput = function () { 
		sliderOutput.value = sliderInput.value + "%";
		chrome.storage.local.set({'haxAlpha': sliderInput.value}, function (obj) { })
		try {
			var gameframe = document.getElementsByClassName('gameframe')[0];
			var bottomSec = gameframe.contentWindow.document.getElementsByClassName('bottom-section')[0];
			var statSec = gameframe.contentWindow.document.getElementsByClassName('stats-view')[0];
			var chatInput = gameframe.contentWindow.document.querySelector('[data-hook="input"]');
		chrome.storage.local.get({'haxTransChatConfig' : false},
			function (items) {
				if (items.haxTransChatConfig) { 
					chatFormat(bottomSec,statSec,chatInput,'absolute');
				}
			});
		}
		catch(e) { }
		};
	
	sliderDiv.append(sliderInput);
	sliderDiv.append(sliderOutput);
	
	var shortcutDiv = document.createElement('div');
	shortcutDiv.align = 'center';
	
	var shortcutPopup = document.createElement('a');
	shortcutPopup.onclick = function () { window.open(chrome.runtime.getURL('new_option.html'), '_blank'); };
	shortcutPopup.innerText = 'Configurar Atajos';
	shortcutDiv.append(shortcutPopup);
	
	var addonSection = document.createElement('div');
	addonSettings.appendChild(addonSection);
	addonSettings.appendChild(copyright());
	addonSection.className = 'section selected';
	addonSection.appendChild(configElem('haxSearchConfig',true,'Barra de Busqueda'));
	addonSection.appendChild(configElem('haxAutoJoinConfig',true,'Autoentrar a una sala'));
	addonSection.appendChild(configElem('haxKickBanConfig',false,'Accesos directos para expulsar/prohibir salas (doble clic)'));
	addonSection.appendChild(configElem('haxHideNavConfig',true,'Ocultar barra de navegación de forma predeterminada'));
	addonSection.appendChild(configElem('haxMuteConfig',true,'Local mute'));
	addonSection.appendChild(configElem('haxNotifConfig',false,'Notificaciones de juego'));
	addonSection.appendChild(configElem('haxTransChatConfig',false,'Chat transparente (0 = sin fondo)'));
	addonSection.appendChild(sliderDiv);
	addonSection.appendChild(chatFontSliderElem());
	addonSection.appendChild(configElem('haxViewModeConfig',false,'View-mode hotkeys'));
	addonSection.appendChild(configElem('haxRecordHotkey',false,'Grabar con la letra R'));
	addonSection.appendChild(configElem('haxShortcutConfig',false,'Ampliación de texto de chat y 😃 atajos'));
	addonSection.appendChild(shortcutDiv);
	addonSection.appendChild(configElem('haxQuickLeaveConfig',false,'Un clic para salir de la sala'));
	addonSection.appendChild(configElem('haxAutoTeamConfig',false,'Auto-unirse al lado preferido'));
	addonSection.appendChild(teamSelectElem());
	addonSection.appendChild(configElem('haxRememberTeam',true,'Recordar el lado al que entro'));
	addonSection.appendChild(configElem('haxTeamHotkeysConfig',true,'Atajos 1/2/3 para elegir lado'));
	addonSection.appendChild(configElem('haxStatsOverlayConfig',true,'Mostrar Ping/FPS en pantalla'));
	addonSection.appendChild(configElem('haxMinimapConfig',true,'Mostrar minimapa'));
	
	
	if (currentView == 'choose-nickname-view') {
		var nicknameView = el.contentWindow.document.getElementsByClassName('choose-nickname-view')[0];
		
		addonSettingsClose.onclick = function () {
			addonSettings.style.display = 'none';
			nicknameView.childNodes[1].style.display = 'flex';
		};
		
		addonSettingsOpen.onclick = function () { 
			addonSettings.style.display = 'flex';
			nicknameView.childNodes[1].style.display = 'none';
		}
		
		nicknameView.appendChild(addonSettings);

		var okButton = el.contentWindow.document.querySelector('[data-hook="ok"]');
		var buttonDiv = document.createElement('div');
		buttonDiv.align = 'center';
		
		var dividerDiv = document.createElement('div');
		dividerDiv.style = 'width:5px; display:inline-block';
		
		okButton.parentNode.insertBefore(buttonDiv, okButton);
		buttonDiv.appendChild(okButton);
		buttonDiv.appendChild(dividerDiv);
		buttonDiv.appendChild(addonSettingsOpen);
	}
	
	else { 
		var gameframe = document.getElementsByClassName('gameframe')[0];
		var settingButton = gameframe.contentWindow.document.querySelector('[data-hook="settings"]');
		var topSec = gameframe.contentWindow.document.getElementsByClassName('top-section')[0];
		addonSettings.style.position = 'absolute';
		addonSettings.style.left = 0;
		addonSettings.style.right = 0;
		addonSettings.style.top = '15%';
		addonSettings.style.marginLeft = 'auto';
		addonSettings.style.marginRight = 'auto';
		topSec.parentNode.appendChild(addonSettings);
		
		// addonSettingsClose.append(' - press ESC twice to apply');
		
		addonSettingsClose.onclick = function () {
			addonSettings.style.display = 'none';
		}
		
		addonSettingsOpen.onclick = function () { 
			addonSettings.style.display = 'flex';
		}
		
		settingButton.parentNode.appendChild(addonSettingsOpen);
	}
}

// pretty settings
function configElem(id, def = false, desc) {
	var newConfig = document.createElement('div');
	newConfig.className = 'toggle';
	newConfig.id = id;
	var obj = {[id] : def};
	
	var icon = document.createElement('i');
	chrome.storage.local.get(obj, function(items) {
		icon.className = (items[id] ? 'icon-ok' : 'icon-cancel');
	});
	
	newConfig.onclick = function() {
		var setStatus = !(icon.className == 'icon-ok');
		var obj = {[id] : setStatus};
		chrome.storage.local.set(obj, function (result) {} );
		icon.className = setStatus ? 'icon-ok' : 'icon-cancel';
		if (id === 'haxTransChatConfig') {
			var gameframe = document.getElementsByClassName('gameframe')[0];
			var bottomSec = gameframe.contentWindow.document.getElementsByClassName('bottom-section')[0];
			var statSec = gameframe.contentWindow.document.getElementsByClassName('stats-view')[0];
			var chatInput = gameframe.contentWindow.document.querySelector('[data-hook="input"]');
			try {
				if (setStatus) { 
					chatFormat(bottomSec,statSec,chatInput,'absolute');
				}
				else {
					bottomSec.removeAttribute('style');
				}
			}
			catch(e) { }
		}
		if (id === 'haxShortcutConfig') {
			var gameframe = document.getElementsByClassName('gameframe')[0];
			var chatInput = gameframe.contentWindow.document.querySelector('[data-hook="input"]');
			try {
				if (setStatus) {
					chatInput.addEventListener("keypress", chatListener);
				}
				else {
					chatInput.removeEventListener("keypress", chatListener);
				}
			}
			catch(e) { }
		}
		if (id === 'haxKickBanConfig') {
			var gameframe = document.getElementsByClassName('gameframe')[0];
			try {
				var players = gameframe.contentWindow.document.querySelectorAll('[class^=player-list-item]');
				var adminStatus = (gameframe.contentWindow.document.querySelector("[class$='view admin']") !== null);
				if (setStatus) {
					players.forEach(x => checkForButtons(x, adminStatus));
				}
				else {
					players.forEach(x => checkForButtons(x, false));
				}
			}
			catch(e) { }
		}
		if (id === 'haxAutoTeamConfig' || id === 'haxRememberTeam') {
			if (typeof refreshAutoTeam === 'function') { refreshAutoTeam(); }
		}
		if (id === 'haxTeamHotkeysConfig') {
			if (typeof refreshTeamHotkeys === 'function') { refreshTeamHotkeys(); }
		}
		if (id === 'haxStatsOverlayConfig') {
			if (typeof refreshStatsOverlay === 'function') { refreshStatsOverlay(); }
		}
		if (id === 'haxMinimapConfig') {
			if (typeof refreshMinimap === 'function') { refreshMinimap(); }
		}
	}
	
	newConfig.appendChild(icon);
	newConfig.append(desc);
	return newConfig
}

function chatFontSliderElem() {
	var wrap = document.createElement('div');
	wrap.className = 'toggle';
	wrap.style.display = 'flex';
	wrap.style.alignItems = 'center';
	wrap.style.justifyContent = 'center';
	wrap.style.gap = '8px';

	var label = document.createElement('span');
	label.innerText = 'Tamaño de letra del chat:';

	var input = document.createElement('input');
	input.type = 'range';
	input.id = 'haxChatFontSize';
	input.min = 8;
	input.max = 16;
	input.step = 1;
	input.style.width = '120px';

	var output = document.createElement('span');
	output.id = 'haxChatFontAmt';

	chrome.storage.local.get({haxChatFontSize: 14}, function (items) {
		input.value = items.haxChatFontSize;
		output.innerText = items.haxChatFontSize + 'px';
	});
	input.oninput = function () {
		output.innerText = input.value + 'px';
		chrome.storage.local.set({haxChatFontSize: parseInt(input.value, 10)}, function () {
			if (typeof haxApplyChatStyle === 'function') { haxApplyChatStyle(); }
		});
	};

	wrap.appendChild(label);
	wrap.appendChild(input);
	wrap.appendChild(output);
	return wrap;
}

function teamSelectElem() {
	var wrap = document.createElement('div');
	wrap.className = 'toggle';
	wrap.style.display = 'flex';
	wrap.style.alignItems = 'center';
	wrap.style.justifyContent = 'center';
	wrap.style.gap = '8px';

	var label = document.createElement('span');
	label.innerText = 'Lado preferido:';

	var select = document.createElement('select');
	select.id = 'haxPreferredTeam';
	[['red', 'Rojo'], ['blue', 'Azul'], ['random', 'Aleatorio']].forEach(function (opt) {
		var option = document.createElement('option');
		option.value = opt[0];
		option.innerText = opt[1];
		select.appendChild(option);
	});

	chrome.storage.local.get({haxPreferredTeam: 'red'}, function (items) {
		select.value = items.haxPreferredTeam;
	});
	select.onchange = function () {
		chrome.storage.local.set({haxPreferredTeam: select.value}, function () {
			if (typeof refreshAutoTeam === 'function') { refreshAutoTeam(); }
		});
	};

	wrap.appendChild(label);
	wrap.appendChild(select);
	return wrap;
}