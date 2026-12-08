import sounds from '../../../../src/game_state/assets/sounds/sounds.js';

function breathing() {
    return new Promise((resolve) => {
        const audio = new Audio('./assets/sounds/breathing/heavy_breathing.mp3');
        audio.preload = 'auto';

        audio.addEventListener('canplaythrough', () => {

            sounds.breathing = audio;
            resolve(audio);
        }, { once: true });

        audio.addEventListener('error', (err) => {
            console.warn('Failed to load breathing audio:', err);
            resolve(null);
        }, { once: true });
    });
}

export default breathing;

