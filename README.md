# HMS HaxApp / HaxBall by GLH

Cliente de escritorio **no oficial** para [HaxBall](https://www.haxball.com/play), armado con **Electron + Nativefier**. Básicamente empaqueta el juego web (HTML5) en una app de Windows/macOS/Linux y le inyecta utilidades y personalización: temas, fondos, atajos, salas favoritas y una extensión que agrega búsqueda de salas, auto-join y atajos de administración.

> El nombre aparece de dos formas en el código: **HMS HaxApp / HaxBall Master Series** (config de Nativefier) y **HaxBall by GLH / Grandes Ligas HaxBall** (interfaz inyectada). Parece el mismo cliente con rebranding.

---

## Qué incluye

### Cliente de escritorio (Electron)
- Ventana propia con posición/tamaño recordados (`electron-window-state`).
- Bandeja del sistema (tray), menú contextual, descargas con `electron-dl`.
- Arranque sin navegador y sin los anuncios laterales de la web (se vacía el `rightbar`).
- **Sin límite de FPS** (`--disable-frame-rate-limit`) para apuntar a mayor fluidez.
- Soporte de instancia única, notificaciones, badge en el dock (macOS) y atajos globales.

### Script inyectado en el juego (`inject/inject-9674b3.js`)
- Encabezado personalizado con accesos a: Jugar, Replays, Mapas, Crear Camiseta, Nick Creator y YouTube.
- Barra de comandos (tecla **F10**) para pegar enlaces de sala o ejecutar comandos:
  - `help`, `info`
  - `shortcut` (atajos de chat / expansión de texto), `notes` (notas)
  - `avatar` / `clearavatar`
  - `extra` / `extraunlock`, `favrooms`
- **Salas favoritas**: añadir, eliminar y mostrar solo las favoritas.
- **Temas visuales** (HaxBall HTML, neón, oscuro, Discord, degradé y varios equipos de fútbol) y **fondos de pantalla** exclusivos.
- Botón para interfaz transparente (UI invisible).
- Sin lógica de versiones ni de actualización: se eliminaron el comando `version`, el chequeo de updates y el aviso de "build viejo".

### Extensión `Haxball-Room-Extension` (HaxBall Tools 0.4.2)
Extensión Manifest V3 que se carga automáticamente al iniciar la app y agrega:
- Búsqueda/filtro de salas por nombre (soporta varios términos con `+`) y **Auto Join**.
- Atajos de administrador para **kick/ban** con un clic.
- **Mute local** de jugadores, notificaciones al ser movido a un equipo.
- Chat transparente con opacidad ajustable (0 = fondo invisible) y tamaño de letra configurable (8–16 px).
- Ocultar/mostrar chat y vistas de cámara extra (5–8).
- Enlaces clicables en el chat, grabación de replay con **R** y macros de texto.
- **Equipo automático**: elegís lado preferido (Rojo/Azul/Aleatorio) y la app se une al lado cuando hay lugar.
- **Recordar lado**: guarda el último equipo en el que entraste.
- **Atajos de equipo**: `1` = Rojo, `2` = Azul, `3` = Espectador (en la sala).
- **HUD Ping/FPS**: overlay flotante con los valores del juego.
- **Minimapa**: muestra el estadio completo y las posiciones de jugadores/bola.
- Todo se configura desde **Add-ons** (en el menú de la sala/nickname) o en las opciones de la extensión.

---

## Stack técnico

- **Electron 45.5.0** (Chromium 156, Node 24). El proyecto se generó originalmente con **Nativefier 47.1.1** sobre Electron 18; `lib/main.js` fue actualizado para Electron 45.
- **TypeScript** + **webpack** (el `lib/main.js` es un bundle)
- `electron-window-state`, `electron-dl`, `electron-context-menu`, `electron-squirrel-startup`
- `loglevel`, `source-map-support`

### Cambios de migración a Electron 45

- `new-window` (eliminado en Electron 22) reemplazado por `webContents.setWindowOpenHandler`.
- Preload con `sandbox: false` explícito, porque Electron 20+ sandboxea por defecto y el preload necesita `fs`/`path`.
- Extensiones cargadas con `session.extensions.loadExtension` (API nueva).
- Extensión migrada a **Manifest V3** (service worker, `action`, `web_accessible_resources`).
- `webRequest.onResponseStarted` usa `<all_urls>` en vez del filtro vacío deprecado.
- Eliminada la dependencia sin uso `discord-rpc`.

## Estructura del proyecto

```
src/                     Código TypeScript (main, preload, componentes, helpers)
lib/                     Build empaquetado que ejecuta Electron (main.js, preload.js)
inject/                  JS/CSS que se inyecta en la página de HaxBall en runtime
Haxball-Room-Extension/  Extensión de navegador (Manifest V3) que se carga al iniciar
nativefier.json          Configuración del cliente (URL objetivo, ventana, tray, etc.)
dist/                    Salida de compilación de TypeScript (tipos/JS)
icon.ico                 Icono de la aplicación
```

## Cómo ejecutarlo

Requiere Node.js y las dependencias ya instaladas o `npm install`:

```bash
npm install
npx electron .
```

El `package.json` apunta a `lib/main.js` y la app lee la configuración desde `nativefier.json`, así que no hace falta compilar para probarla. Para regenerar el bundle:

```bash
npx webpack
```

Para empaquetar un instalador se usó Nativefier con `nativefier.json` como configuración (URL objetivo: `https://www.haxball.com/play`).

---

## Advertencias

- Proyecto **no oficial** y sin afiliación con HaxBall.
- **Carga remota de código deshabilitada:** el bloque que descargaba y ejecutaba `game-min_custom.js` desde GitHub/CDN fue eliminado de `inject/inject-9674b3.js`. Algunas funciones que dependían de ese script (avatar/extrapolación) pueden no estar disponibles.
- **Player Auth removido de la app:** se eliminó el comando `auth` y el acceso directo del encabezado, por lo que la app ya no guarda ni muestra la clave privada. Las claves que ya estén en `localStorage` no se borraron automáticamente.
- **Discord eliminado:** se quitaron el Rich Presence (IPC + `clientId`), los enlaces de invitación del encabezado, el mensaje de `info` y el enlace de la extensión. La app ya no expone invitaciones de Discord (queda solo un tema visual llamado "Discord").
- Para que funcionen los scripts inyectados, la ventana usa `sandbox: false` y `contextIsolation: false`; es lo que requiere el diseño actual, pero reduce el aislamiento del renderer.
- Electron no implementa `chrome.notifications`, así que la opción de notificaciones de la extensión no funciona (el permiso queda declarado pero se ignora).
- El minimapa y los atajos de equipo dependen del DOM/canvas de Haxball. Si el juego cambia su estructura, alguna función puede dejar de verse o necesitar ajustes.
- El equipo automático solo se une cuando hay un lugar libre; no cambia de equipo si el host ya te movió a uno.
- El `tsconfig.json` referencia `../shared` (estructura interna de Nativefier). El código ya viene bundleado en `lib/`, pero compilar el TypeScript desde esta carpeta suelta puede fallar si no está esa carpeta.
