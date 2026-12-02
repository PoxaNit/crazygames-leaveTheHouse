import game_state from '../../../game_state/game_state.js';

const r_menu = document.getElementById('revive-menu');
const revive_timer_text = document.getElementById('revive-timer-text');

function revive_menu() {
    if (!r_menu) return;

    if (game_state.match_status !== 'game over' || game_state.is_ad_playing) {
        r_menu.style.display = 'none';
        return;
    }

    if (game_state.time.game_over_timer < 2.5) {
        r_menu.style.display = 'none';
        return;
    }

    if (game_state.revived) {
        r_menu.style.display = 'none';
        game_state.match_status = 'menu';
        return;
    }

    r_menu.style.display = 'flex';
    game_state.time.revive_menu_timer -= game_state.time.delta_time;

    const seconds_left = Math.max(0, Math.ceil(game_state.time.revive_menu_timer));
    if (revive_timer_text) {
        revive_timer_text.textContent = `Closing in ${seconds_left}s...`;
    }

    if (game_state.time.revive_menu_timer <= 0.0) {
        r_menu.style.display = 'none';
        game_state.match_status = 'menu';
    }
}

export default revive_menu;

