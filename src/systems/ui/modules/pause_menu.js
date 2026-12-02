import game_state from '../../../game_state/game_state.js';

const p_menu = document.getElementById('pause-menu');

function pause_menu() {
    if (!p_menu) return;

    if (game_state.match_status === 'paused') {
        p_menu.style.display = 'flex';
    } else {
        p_menu.style.display = 'none';
    }
}

export default pause_menu;

