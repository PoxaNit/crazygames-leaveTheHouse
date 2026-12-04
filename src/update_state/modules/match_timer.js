import game_state from '../../game_state/game_state.js';

function match_timer() {
    if (game_state.match_status !== 'playing') return;

    game_state.time.match_timer += game_state.time.delta_time;

}

export default match_timer;

