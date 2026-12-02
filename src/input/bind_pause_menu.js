import game_state from '../game_state/game_state.js';
import pause from '../systems/pause/pause.js';
import unpause from '../systems/pause/unpause.js';

function bind_pause_menu() {
    const pause_menu = document.getElementById('pause-menu');
    const btn_resume = document.getElementById('btn-resume');
    const btn_main_menu = document.getElementById('btn-pause-main-menu');
    

    function open_pause() {
        pause();
    }

    function close_pause() {
        unpause();
    }

    btn_resume?.addEventListener('click', () => {
        btn_resume.blur();
        close_pause();
    });

    btn_main_menu?.addEventListener('click', () => {
        btn_main_menu.blur();
        game_state.match_status = 'menu';
    });

    document.addEventListener('keydown', (e) => {
        if (e.repeat) return;

        if (e.key === 'p' || e.key === 'P') {
            if (game_state.match_status === 'playing') {
                open_pause();
            } else if (game_state.match_status === 'paused') {
                close_pause();
            }
        }
    });
}

export default bind_pause_menu;

