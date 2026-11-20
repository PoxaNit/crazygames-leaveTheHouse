import game_state from '../../../../src/game_state/game_state.js';

function key_collecting() {
    return new Promise((resolve) => {
        const audio = new Audio('./assets/sounds/key_collecting/prmodrai-key-404884.mp3');
        audio.preload = 'auto';

        audio.addEventListener('canplaythrough', () => {
            if (!game_state.assets) game_state.assets = {};
            if (!game_state.assets.sounds) game_state.assets.sounds = {};

            game_state.assets.sounds.key_collecting = audio;
            resolve(audio);
        }, { once: true });

        audio.addEventListener('error', (err) => {
            console.warn('Failed to load key_collecting audio:', err);
            resolve(null);
        }, { once: true });
    });
}

export default key_collecting;

