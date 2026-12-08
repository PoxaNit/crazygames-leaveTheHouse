import game_state from '../../../game_state/game_state.js';

const loading_el = document.getElementById('loading-screen');

function loading_screen() {
    if (!loading_el) return;

    if (game_state.game_loading) {
        loading_el.style.display = 'flex';
    } else {
        loading_el.style.display = 'none';
    }
}

export default loading_screen;

