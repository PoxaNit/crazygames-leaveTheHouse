import game_state from '../../game_state/game_state.js';

let has_played = false;

function screaming () {
    const sound = game_state.assets?.sounds?.screaming;
    if (!sound) return;

    const is_captured = game_state.monster.state?.action === 'captured_player';

    if (is_captured && !has_played) {
        if (!game_state.sound_muted) {
            sound.currentTime = 0;
            sound.play().catch(() => {});
        }
        has_played = true;
    } else if (!is_captured) {
        has_played = false;
    }
}

export default screaming;

