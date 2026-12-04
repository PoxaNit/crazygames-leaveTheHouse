import game_state from '../../../game_state/game_state.js';
import format_time_hhmmss from '../../time/format_time_hhmmss.js';

const timer_el = document.getElementById('hud-timer');

function hud_timer() {
    if (!timer_el) return;

    const is_in_match =
        game_state.match_status === 'playing' ||
        game_state.match_status === 'paused';

    if (is_in_match && game_state.show_timer) {
        timer_el.textContent = format_time_hhmmss(game_state.time?.match_timer);
        timer_el.style.display = 'block';
    } else {
        timer_el.style.display = 'none';
    }
}

export default hud_timer;

