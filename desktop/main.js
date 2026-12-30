/* Klavando für Windows: eigenes Fenster um die Web-App. Updates kommen automatisch von der Webseite. */
const { app, BrowserWindow, shell, session, dialog } = require('electron');
const path = require('path');
const URL_APP = 'https://fidg0.github.io/klavier-trainer/';
const TEST = process.env.KT_URL;   /* nur für Tests */
const HOME = TEST || URL_APP;
/* 30.12. (neuer Name): der Datenordner heißt weiter wie früher, sonst wären nach dem Update alle Stücke und Sterne weg. Muss vor allem anderen stehen */
const DATEN = path.join(app.getPath('appData'), 'Klavier Trainer');
require('fs').mkdirSync(DATEN, { recursive: true });
app.setPath('userData', DATEN);
if (!app.requestSingleInstanceLock()) app.quit();
app.setAppUserModelId('de.fidg0.klaviertrainer');
let win = null;

function create() {
  win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 380, minHeight: 600, backgroundColor: '#141130', title: 'Klavando',
    icon: path.join(__dirname, 'icon.png'), autoHideMenuBar: true, show: false,
    webPreferences: { contextIsolation: true, sandbox: true, backgroundThrottling: false, preload: path.join(__dirname, 'preload.js') }
  });
  win.setMenu(null);
  win.once('ready-to-show', () => { win.show(); });
  const ses = win.webContents.session;
  /* Nur Mikrofon, Vollbild, Zwischenablage und wacher Bildschirm */
  const ok = ['media', 'fullscreen', 'clipboard-sanitized-write', 'clipboard-read', 'screen-wake-lock'];
  ses.setPermissionRequestHandler((wc, perm, cb) => cb(ok.includes(perm)));
  ses.setPermissionCheckHandler((wc, perm) => ok.includes(perm));
  /* Gespeicherte Videos: Speichern-Fenster öffnet im Ordner Videos */
  ses.on('will-download', (e, item) => {
    item.setSaveDialogOptions({ title: 'Video speichern', defaultPath: path.join(app.getPath('videos'), item.getFilename()) });
  });
  /* Links nach draußen im normalen Browser öffnen */
  win.webContents.setWindowOpenHandler(({ url }) => { if (!url.startsWith(HOME)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(HOME) && !url.startsWith('file:')) { e.preventDefault(); shell.openExternal(url); } });
  /* F11 Vollbild, F5 neu laden, Esc verlässt Vollbild */
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return;
    if (i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    else if (i.key === 'F5') { win.webContents.reloadIgnoringCache(); e.preventDefault(); }
    else if (i.key === 'Escape' && win.isFullScreen()) win.setFullScreen(false);
  });
  /* Ohne Internet beim allerersten Start: freundliche Seite statt weißem Fenster */
  win.webContents.on('did-fail-load', (e, code, desc, url, main) => { if (main && code !== -3) win.loadFile(path.join(__dirname, 'offline.html')); });
  win.webContents.on('render-process-gone', () => { dialog.showMessageBox(win, { type: 'warning', message: 'Die App hatte ein Problem und startet neu.' }).then(() => win.loadURL(HOME)); });
  win.loadURL(HOME);
}
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
