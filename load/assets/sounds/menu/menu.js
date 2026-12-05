import sounds from '../../../../src/game_state/assets/sounds/sounds.js';

function menu() {
    return new Promise((resolve) => {
        const audio = new Audio('./assets/sounds/menu/menu.mp3');
        audio.preload = 'auto';
        audio.loop = true;

        audio.addEventListener('canplaythrough', () => {
            sounds.menu = audio;
            resolve(audio);
        }, { once: true });

        audio.addEventListener('error', (err) => {
            console.warn('Failed to load menu audio:', err);
            resolve(null);
        }, { once: true });
    });
}

export default menu;

