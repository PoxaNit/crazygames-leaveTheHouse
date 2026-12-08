import game_state from '../../../game_state/game_state.js';
import format_time_hhmmss from '../../time/format_time_hhmmss.js';

const m_menu = document.getElementById('main-menu');
const game_message = document.getElementById('game_message');
const menu_stats = document.getElementById('menu-stats');
const best_time_box = document.getElementById('best-time-box');
const best_time_text = document.getElementById('best-time-text');
const last_time_box = document.getElementById('last-time-box');
const last_time_text = document.getElementById('last-time-text');

const canvas = document.getElementById('gameCanvas');
const ctx = canvas?.getContext('2d');

function main_menu() {
    if (!m_menu) return;

    if (game_state.match_status === 'menu') {
        if (game_message) {
            game_message.textContent = '';
        }

        if (ctx && canvas) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }

        const best_match_time = game_state.time?.best_match_time;
        const last_match_time = game_state.time?.last_match_time;

        const has_best = typeof best_match_time === 'number';
        const has_last = typeof last_match_time === 'number';

        if (menu_stats) {
            menu_stats.style.display = (has_best || has_last) ? 'flex' : 'none';
        }

        if (best_time_box && best_time_text) {
            best_time_box.style.display = has_best ? 'block' : 'none';
            if (has_best) best_time_text.textContent = format_time_hhmmss(best_match_time);
        }

        if (last_time_box && last_time_text) {
            last_time_box.style.display = has_last ? 'block' : 'none';
            if (has_last) last_time_text.textContent = format_time_hhmmss(last_match_time);
        }

        m_menu.style.display = 'flex';
    } else {
        m_menu.style.display = 'none';
    }
}

export default main_menu;

