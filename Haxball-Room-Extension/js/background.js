// Manifest V3: service worker. Los listeners se registran arriba, sin anidarlos.
function showNotification(id, opt) {
	if (!chrome.notifications || !opt) {
		return;
	}
	const options = Object.assign({}, opt, {
		iconUrl: chrome.runtime.getURL("icons/icon.png")
	});
	try {
		chrome.notifications.clear(id, function () {
			chrome.notifications.create(id, options, function () {});
		});
	} catch (err) {
		console.log("HaxBall Tools: notifications no disponible", err);
	}
}

chrome.runtime.onMessage.addListener(function (request) {
	if (!request) {
		return;
	}
	if (request.type === "highlight" || request.type === "team") {
		showNotification(request.type, request.opt);
	}
});
