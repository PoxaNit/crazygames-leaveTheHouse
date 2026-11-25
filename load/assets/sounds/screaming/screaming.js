import sounds from '../../../../src/game_state/assets/sounds/sounds.js';

function screaming() {
    return new Promise((resolve) => {
        const audio = new Audio('./assets/sounds/screaming/screaming.mp3');
        audio.preload = 'auto';

        audio.addEventListener('canplaythrough', () => {

            sounds.screaming = audio;
            resolve(audio);
        }, { once: true });

        audio.addEventListener('error', (err) => {
            console.warn('Failed to load screaming audio:', err);
            resolve(null);
        }, { once: true });
    });
}

export default screaming;

