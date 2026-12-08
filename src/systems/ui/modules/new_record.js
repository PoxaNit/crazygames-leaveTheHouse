import game_state from '../../../game_state/game_state.js';

const new_record_el = document.getElementById('new-record-text');

function new_record() {
    if (!new_record_el) return;

    if (game_state.match_status === 'victory' && game_state.is_new_record) {
        new_record_el.style.display = 'block';
    } else {
        new_record_el.style.display = 'none';
    }
}

export default new_record;

