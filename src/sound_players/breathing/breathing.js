import game_state from '../../game_state/game_state.js';

let played = false;
let timer = 0;

function breathing() {
    const sound = game_state.assets?.sounds?.breathing;
    if (!sound) return;

    if (game_state.match_status === 'victory') {
        if (!played) {
            played = true;
            timer = 0;
            sound.currentTime = 0;
            sound.play().catch(() => {});
        }

        timer += game_state.time.delta_time;

        if (timer >= 3.0 && !sound.paused) {
            sound.pause();
            sound.currentTime = 0;
        }
    } else {
        if (!sound.paused) {
            sound.pause();
            sound.currentTime = 0;
        }
        played = false;
        timer = 0;
    }
}

export default breathing;

