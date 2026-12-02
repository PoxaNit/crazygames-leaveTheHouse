import game_state from '../../game_state/game_state.js';

function pause() {
    if (game_state.match_status !== 'playing') return;

    game_state.match_status = 'paused';
    game_state.paused_sounds = [];

    if (game_state.assets?.sounds) {
        Object.values(game_state.assets.sounds).forEach(sound => {
            if (sound && !sound.paused && !sound.ended) {
                sound.pause();
                game_state.paused_sounds.push(sound);
            }
        });
    }

    window.CrazyGames?.SDK?.game?.gameplayStop?.();
}

export default pause;

