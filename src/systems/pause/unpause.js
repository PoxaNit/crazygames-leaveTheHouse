import game_state from '../../game_state/game_state.js';

function unpause() {
    if (game_state.match_status !== 'paused') return;

    game_state.match_status = 'playing';

    if (!game_state.audio_muted && Array.isArray(game_state.paused_sounds)) {
        game_state.paused_sounds.forEach(sound => {
            sound.play().catch(() => {});
        });
    }
    game_state.paused_sounds = [];

    window.CrazyGames?.SDK?.game?.gameplayStart?.();
}

export default unpause;

