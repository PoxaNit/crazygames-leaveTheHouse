import game_state from '../../game_state/game_state.js';

function menu() {
    const sound = game_state.assets?.sounds?.menu;
    if (!sound) return;

    if (game_state.match_status === 'menu' && !game_state.audio_muted) {
        if (sound.paused) {
            sound.volume = 0.25;
            sound.play().catch(() => {});
        }
    } else {
        if (!sound.paused) {
            sound.pause();
            sound.currentTime = 0;
        }
    }
}

export default menu;

