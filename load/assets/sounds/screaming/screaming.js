import game_state from '../../../../src/game_state/game_state.js';

function screaming() {
    return new Promise((resolve) => {
        const audio = new Audio('./assets/sounds/screaming/dragon-studio-scary-scream-401725.mp3');
        audio.preload = 'auto';

        audio.addEventListener('canplaythrough', () => {
            if (!game_state.assets) game_state.assets = {};
            if (!game_state.assets.sounds) game_state.assets.sounds = {};

            game_state.assets.sounds.screaming = audio;
            resolve(audio);
        }, { once: true });

        audio.addEventListener('error', (err) => {
            console.warn('Failed to load screaming audio:', err);
            resolve(null);
        }, { once: true });
    });
}

export default screaming;

