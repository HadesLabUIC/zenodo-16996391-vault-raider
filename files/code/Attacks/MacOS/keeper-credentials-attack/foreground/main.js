const { app, BrowserWindow} = require('electron')
const { exec } = require('child_process');
const path = require('path');
const url = require('url');

let win;

function createWindow () {
  win = new BrowserWindow({
    width: 1000,
    height: 600,
    alwaysOnTop: true,
    frame: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  const loginUrl = url.format({
    pathname: path.join(__dirname, 'index.html'),
    protocol: 'file:',
    slashes: true,
  });
  win.loadURL(loginUrl);
}

app.on('ready', async () => {
  createWindow();
  const executable_path = app.getPath('exe');
  const index = executable_path.indexOf("MacOS/");
  const appPath = executable_path.substring(0, index) + "keeper-attack-background.app";

  exec(`open -a "${appPath}"`, (err) => {
    if (err) {
      console.error(`Failed to open ${appPath}:`, err);
    }
  });
});