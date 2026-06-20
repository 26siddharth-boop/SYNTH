const { app, BrowserWindow } = require('electron');

function createWindow () {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    titleBarStyle: 'hiddenInset', // Gives it a sleek Mac window look
    webPreferences: { nodeIntegration: true }
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);