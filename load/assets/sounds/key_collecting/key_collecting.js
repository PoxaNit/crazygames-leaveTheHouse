import sounds from '../../../../src/game_state/assets/sounds/sounds.js';

function key_collecting() {
    return new Promise((resolve) => {
        const audio = new Audio('./assets/sounds/key_collecting/key_collecting.mp3');
        audio.preload = 'auto';

        audio.addEventListener('canplaythrough', () => {

            sounds.key_collecting = audio;
            resolve(audio);
        }, { once: true });

        audio.addEventListener('error', (err) => {
            console.warn('Failed to load key_collecting audio:', err);
            resolve(null);
        }, { once: true });
    });
}

export default key_collecting;

