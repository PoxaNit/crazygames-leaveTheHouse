import game_state from '../../game_state/game_state.js';

function key_collecting() {
    const sound = game_state.assets?.sounds?.key_collecting;
    if (!sound) return;

    if (game_state.player.collected_key && !game_state.sound_muted) {
        sound.currentTime = 0;
        sound.play().catch(() => {});
    }
}

export default key_collecting;

