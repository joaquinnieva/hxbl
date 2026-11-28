import { dialog, BrowserWindow, Event, WebContents } from 'electron';

import { linkIsInternal, nativeTabsSupported, openExternal } from './helpers';
import * as log from './loggingHelper';
import {
  blockExternalURL,
  createAboutBlankWindow,
  createNewTab,
  injectCSS,
  sendParamsOnDidFinishLoad,
  setProxyRules,
} from './windowHelpers';
import { WindowOptions } from '../../../shared/src/options/model';

export function onNewWindowHelper(
  options: WindowOptions,
  setupWindow: (options: WindowOptions, window: BrowserWindow) => void,
  urlToGo: string,
  disposition: string | undefined,
  preventDefault: (newGuest?: BrowserWindow) => void,
  parent?: BrowserWindow,
): Promise<void> {
  log.debug('onNewWindowHelper', {
    options,
    urlToGo,
    disposition,
    preventDefault,
    parent,
  });
  try {
    if (
      !linkIsInternal(
        options.targetUrl,
        urlToGo,
        options.internalUrls,
        options.strictInternalUrls,
      )
    ) {
      preventDefault();
      if (options.blockExternalUrls) {
        return new Promise((resolve) => {
          blockExternalURL(urlToGo)
            .then(() => resolve())
            .catch((err: unknown) => {
              throw err;
            });
        });
      } else {
        return openExternal(urlToGo);
      }
    }
    // Normally the following would be:
    // if (urlToGo.startsWith('about:blank'))...
    // But due to a bug we resolved in https://github.com/nativefier/nativefier/issues/1197
    // Some sites use about:blank#something to use as placeholder windows to fill
    // with content via JavaScript. So we'll stay specific for now...
    else if (['about:blank', 'about:blank#blocked'].includes(urlToGo)) {
      return Promise.resolve(
        preventDefault(createAboutBlankWindow(options, setupWindow, parent)),
      );
    } else if (nativeTabsSupported()) {
      return Promise.resolve(
        preventDefault(
          createNewTab(
            options,
            setupWindow,
            urlToGo,
            disposition === 'foreground-tab',
            parent,
          ),
        ),
      );
    }
    return Promise.resolve(undefined);
  } catch (err: unknown) {
    return Promise.reject(err);
  }
}

export function onNewWindowDetails(
  options: WindowOptions,
  setupWindow: (options: WindowOptions, window: BrowserWindow) => void,
  details: { url: string; disposition: string },
  parent?: BrowserWindow,
): { action: 'deny' | 'allow' } {
  log.debug('onNewWindowDetails', { options, details, parent });
  const urlToGo = details.url;
  try {
    // Páginas internas de extensiones (opciones, emojis, etc.).
    if (urlToGo.startsWith('chrome-extension://')) {
      return { action: 'allow' };
    }
    if (
      !linkIsInternal(
        options.targetUrl,
        urlToGo,
        options.internalUrls,
        options.strictInternalUrls,
      )
    ) {
      if (options.blockExternalUrls) {
        blockExternalURL(urlToGo).catch((err) =>
          log.error('onNewWindowDetails blockExternalURL ERROR', err),
        );
      } else {
        openExternal(urlToGo).catch((err) =>
          log.error('onNewWindowDetails openExternal ERROR', err),
        );
      }
      return { action: 'deny' };
    }
    if (['about:blank', 'about:blank#blocked'].includes(urlToGo)) {
      createAboutBlankWindow(options, setupWindow, parent);
      return { action: 'deny' };
    }
    if (nativeTabsSupported()) {
      createNewTab(
        options,
        setupWindow,
        urlToGo,
        details.disposition === 'foreground-tab',
        parent,
      );
      return { action: 'deny' };
    }
    return { action: 'allow' };
  } catch (err: unknown) {
    log.error('onNewWindowDetails ERROR', err);
    return { action: 'deny' };
  }
}

export function onWillNavigate(
  options: WindowOptions,
  event: Event,
  urlToGo: string,
): Promise<void> {
  log.debug('onWillNavigate', { options, event, urlToGo });
  if (
    !linkIsInternal(
      options.targetUrl,
      urlToGo,
      options.internalUrls,
      options.strictInternalUrls,
    )
  ) {
    event.preventDefault();
    if (options.blockExternalUrls) {
      return new Promise((resolve) => {
        blockExternalURL(urlToGo)
          .then(() => resolve())
          .catch((err: unknown) => {
            throw err;
          });
      });
    } else {
      return openExternal(urlToGo);
    }
  }
  return Promise.resolve(undefined);
}

export function onWillPreventUnload(
  event: Event & { sender?: WebContents },
): void {
  log.debug('onWillPreventUnload', event);

  const webContents = event.sender;
  if (!webContents) {
    return;
  }

  const browserWindow =
    BrowserWindow.fromWebContents(webContents) ??
    BrowserWindow.getFocusedWindow();
  if (browserWindow) {
    const choice = dialog.showMessageBoxSync(browserWindow, {
      type: 'question',
      buttons: ['Proceed', 'Stay'],
      message:
        'You may have unsaved changes, are you sure you want to proceed?',
      title: 'Changes you made may not be saved.',
      defaultId: 0,
      cancelId: 1,
    });
    if (choice === 0) {
      event.preventDefault();
    }
  }
}

export function setupNativefierWindow(
  options: WindowOptions,
  window: BrowserWindow,
): void {
  if (options.proxyRules) {
    setProxyRules(window, options.proxyRules);
  }

  injectCSS(window);

  window.webContents.on('will-navigate', (event: Event, url: string) => {
    onWillNavigate(options, event, url).catch((err) => {
      log.error('window.webContents.on.will-navigate ERROR', err);
      event.preventDefault();
    });
  });
  window.webContents.on('will-prevent-unload', onWillPreventUnload);

  sendParamsOnDidFinishLoad(options, window);
}
