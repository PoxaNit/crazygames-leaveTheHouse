import sounds from '../../../../src/game_state/assets/sounds/sounds.js';

function load_ambient_track(path, key) {
    return new Promise((resolve) => {
        const audio = new Audio(path);
        audio.preload = 'auto';
        audio.loop = true;

        audio.addEventListener('canplaythrough', () => {
            sounds[key] = audio;
            resolve(audio);
        }, { once: true });

        audio.addEventListener('error', (err) => {
            console.warn(`Failed to load ${key} audio:`, err);
            resolve(null);
        }, { once: true });
    });
}

async function ambient() {
    await load_ambient_track('./assets/sounds/ambient/ambient_1.mp3', 'ambient_1');
    await load_ambient_track('./assets/sounds/ambient/ambient_2.mp3', 'ambient_2');
}

export default ambient;

