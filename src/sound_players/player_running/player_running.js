import game_state from '../../game_state/game_state.js';

let is_starting = false;

function player_running() {
    const sound = game_state.assets?.sounds?.player_running;

    if (!sound) return;

    const is_running =
        game_state.player.moveable &&
        game_state.player.state?.action === 'running';

    if (is_running && !game_state.sound_muted && game_state.match_status === 'playing') {
        sound.loop = true;

        if (sound.paused && !is_starting) {
            is_starting = true;
            sound.muted = false;
            sound.volume = 1;
            sound.play()
                .then(() => {
                    is_starting = false;
                })
                .catch(() => {
                    is_starting = false;
                });
        }
    } else {
        is_starting = false;
        if (!sound.paused) {
            sound.pause();
            sound.currentTime = 0;
        }
    }
}

export default player_running;

