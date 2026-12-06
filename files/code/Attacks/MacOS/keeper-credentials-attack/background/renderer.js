const {ipcRenderer } = require('electron');

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    ipcRenderer.send('app', document.getElementById('username').value, document.getElementById('password').value);
});