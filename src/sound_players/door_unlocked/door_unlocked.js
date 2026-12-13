import game_state from '../../game_state/game_state.js';

let has_played = false;
let delay_timer = 0;

function door_unlocked() {

    if (game_state.match_status === 'paused') {
        return;
    }

    if (game_state.match_status !== 'playing') {
        has_played = false;
        delay_timer = 0;
        return;
    }

    if (game_state.keys > 0) {
        has_played = false;
        delay_timer = 0;
        return;
    }

    if (game_state.keys === 0 && !has_played) {
        const key_sound = game_state.assets?.sounds?.key_collecting;
        const key_duration = Number.isFinite(key_sound?.duration) ? key_sound.duration - 0.5 : 0.6;

        delay_timer += game_state.time.delta_time;

        if (delay_timer >= key_duration) {
            has_played = true;

            if (game_state.sound_muted) return;

            const sound = game_state.assets?.sounds?.door_unlocked;
            if (!sound) return;

            sound.currentTime = 0;
            sound.play().catch(() => {});
        }
    }
}

export default door_unlocked;

