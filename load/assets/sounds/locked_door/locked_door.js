import sounds from '../../../../src/game_state/assets/sounds/sounds.js';

function locked_door() {
    return new Promise((resolve) => {
        const audio = new Audio('./assets/sounds/locked_door/locked_door.mp3');
        audio.preload = 'auto';

        audio.addEventListener('canplaythrough', () => {

            sounds.locked_door = audio;
            resolve(audio);
        }, { once: true });

        audio.addEventListener('error', (err) => {
            console.warn('Failed to load locked_door audio:', err);
            resolve(null);
        }, { once: true });
    });
}

export default locked_door;

