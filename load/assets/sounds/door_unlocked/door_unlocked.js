import sounds from '../../../../src/game_state/assets/sounds/sounds.js';

function door_unlocked() {
    return new Promise((resolve) => {
        const audio = new Audio('./assets/sounds/door_unlocked/door_unlocked.mp3');
        audio.preload = 'auto';

        audio.addEventListener('canplaythrough', () => {

            sounds.door_unlocked = audio;
            resolve(audio);
        }, { once: true });

        audio.addEventListener('error', (err) => {
            console.warn('Failed to load door_unlocked audio:', err);
            resolve(null);
        }, { once: true });
    });
}

export default door_unlocked;

