const { app, BrowserWindow, Menu, session } = require('electron');
const path = require('path');

let mainWindow = null;

function createWindow() {
  // Auto-grant Web MIDI & SysEx permissions so Alesis VI49 works immediately
  const ses = session.defaultSession;
  ses.setPermissionRequestHandler((webContents, permission, callback) => {
    if (permission === 'midi' || permission === 'midiSysex' || permission === 'media') {
      callback(true);
      return;
    }
    callback(false);
  });
  ses.setPermissionCheckHandler((webContents, permission) => {
    return permission === 'midi' || permission === 'midiSysex' || permission === 'media';
  });

  mainWindow = new BrowserWindow({
    width: 1380,
    height: 860,
    minWidth: 960,
    minHeight: 680,
    backgroundColor: '#0d1117',
    title: 'Xenolab',
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    trafficLightPosition: { x: 14, y: 12 },
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'app', 'index.html'));

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function buildAppMenu() {
  const isMac = process.platform === 'darwin';
  const sendClick = (id) => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.executeJavaScript(`document.getElementById('${id}')?.click()`).catch(() => {});
    }
  };

  const template = [
    ...(isMac ? [{
      label: app.name,
      submenu: [
        { role: 'about' },
        { type: 'separator' },
        { role: 'services' },
        { type: 'separator' },
        { role: 'hide' },
        { role: 'hideOthers' },
        { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit' }
      ]
    }] : []),
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'selectAll' }
      ]
    },
    {
      label: 'Synth',
      submenu: [
        { label: 'Toggle Drone', accelerator: 'CmdOrCtrl+D', click: () => sendClick('btnDrone') },
        { label: 'Toggle Latch', accelerator: 'CmdOrCtrl+L', click: () => sendClick('btnLatch') },
        { label: 'Play Scale', accelerator: 'CmdOrCtrl+P', click: () => sendClick('btnArp') },
        { label: 'Silence All Voices', accelerator: 'CmdOrCtrl+.', click: () => sendClick('btnPanic') },
        { type: 'separator' },
        { label: 'Alesis VI49 & MIDI Panel', accelerator: 'CmdOrCtrl+M', click: () => sendClick('midiBadge') }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    {
      label: 'Window',
      submenu: [
        { role: 'minimize' },
        { role: 'zoom' },
        ...(isMac ? [{ type: 'separator' }, { role: 'front' }] : [{ role: 'close' }])
      ]
    }
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

// Keep Web Audio responsive with low-latency audio flags
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

app.whenReady().then(() => {
  buildAppMenu();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
