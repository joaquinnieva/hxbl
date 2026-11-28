// transparent chat by P a c i f i c and xenon
function haxChatBg(alpha) {
	alpha = parseInt(alpha, 10);
	if (isNaN(alpha)) { alpha = 30; }
	alpha = Math.max(0, Math.min(100, alpha)) / 100;
	return 'rgba(26,33,37,' + alpha + ')';
}

function chatFormat(btm, stats, ipt, posn) {
	chrome.storage.local.get({'haxAlpha' : 30},
	function (items) {
		btm.style.position = posn;
		btm.style.left = '0px';
		btm.style.right = '0px';
		btm.style.bottom = '0px';
		btm.style.background = haxChatBg(items.haxAlpha);
		stats.style.background = 'unset';
		ipt.style.background = haxChatBg(items.haxAlpha);
		if (typeof haxApplyChatStyle === 'function') { haxApplyChatStyle(); }
	});
}