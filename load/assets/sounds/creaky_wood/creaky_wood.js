import sounds from '../../../../src/game_state/assets/sounds/sounds.js';

function creaky_wood() {
    return new Promise((resolve) => {
        const audio = new Audio('./assets/sounds/creaky_wood/creaky_wood.mp3');
        audio.preload = 'auto';

        audio.addEventListener('canplaythrough', () => {

            sounds.creaky_wood = audio;
            resolve(audio);
        }, { once: true });

        audio.addEventListener('error', (err) => {
            console.warn('Failed to load creaky_wood audio:', err);
            resolve(null);
        }, { once: true });
    });
}

export default creaky_wood;

