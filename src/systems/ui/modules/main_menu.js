import game_state from '../../../game_state/game_state.js';

const m_menu = document.getElementById('main-menu');
const canvas = document.getElementById('gameCanvas');
const ctx = canvas?.getContext('2d');

const game_message = document.getElementById('game_message');

function main_menu() {
    if (!m_menu) return;

    if (game_state.match_status === 'menu') {
        if (ctx && canvas) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        m_menu.style.display = 'flex';

	game_message.textContent = '';

    } else {
        m_menu.style.display = 'none';
    }
}

export default main_menu;

