const {ipcRenderer} = require('electron');

window.addEventListener('DOMContentLoaded', () => {
    const playButton = document.getElementById('playButton');
    const videoPlayer = document.getElementById('videoPlayer');
    let clicked = false;

    playButton.addEventListener('click', () => {
        if (clicked) {
            return;
        }
        clicked = true;
        // Play the video when the play button is clicked
        videoPlayer.play();

        // MALICIOUS CONTENT: Start stealing credentials underneath, while the video is playing
        ipcRenderer.send('start-stealing');
    });
});