import game_state from '../game_state/game_state.js';
import start_game from '../game_state/start_game.js';
import input_state from './input_state/input_state.js';
import bind_main_menu from './bind_main_menu.js';
import bind_revive_menu from './bind_revive_menu.js';
import bind_pause_menu from './bind_pause_menu.js';

function bind_inputs() {
    bind_main_menu();
    bind_revive_menu();
    bind_pause_menu();

    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowUp' || e.key === 'Up') input_state.up_arrow = true;
        if (e.key === 'ArrowDown' || e.key === 'Down') input_state.down_arrow = true;
        if (e.key === 'ArrowLeft' || e.key === 'Left') input_state.left_arrow = true;
        if (e.key === 'ArrowRight' || e.key === 'Right') input_state.right_arrow = true;

        if (e.key === 'p') input_state.p = true;

        if (e.key === 'e' && !game_state.game_running) start_game();

        if (e.key === 'r' || e.key === 'R') input_state.r = true;
    });

    document.addEventListener('keyup', e => {
        if (e.key === 'ArrowUp' || e.key === 'Up') input_state.up_arrow = false;
        if (e.key === 'ArrowDown' || e.key === 'Down') input_state.down_arrow = false;
        if (e.key === 'ArrowLeft' || e.key === 'Left') input_state.left_arrow = false;
        if (e.key === 'ArrowRight' || e.key === 'Right') input_state.right_arrow = false;

        if (e.key === 'p') input_state.p = false;

        if (e.key === 'r' || e.key === 'R') input_state.r = false;
    });
}

export default bind_inputs;

