import sounds from '../../../../src/game_state/assets/sounds/sounds.js';

function player_running() {
    return new Promise((resolve) => {
        const audio = new Audio('./assets/sounds/player_running/player_running.mp3');
        audio.preload = 'auto';

        audio.addEventListener('canplaythrough', () => {

            sounds.player_running = audio;
            resolve(audio);
        }, { once: true });

        audio.addEventListener('error', (err) => {
            console.warn('Failed to load player_running audio:', err);
            resolve(null);
        }, { once: true });
    });
}

export default player_running;

