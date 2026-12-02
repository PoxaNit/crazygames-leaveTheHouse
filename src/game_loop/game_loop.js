import update_state from '../update_state/update_state.js';
import draw from '../drawers/draw.js';
import play from '../sound_players/play.js';
import game_state from '../game_state/game_state.js';
import ui from '../systems/ui/ui.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const TARGET_FPS = 30;
const FRAME_DURATION = 1000 / TARGET_FPS;
let last_time = performance.now();

function game_loop() {
    requestAnimationFrame(game_loop);

    const current_time = performance.now();
    const elapsed = current_time - last_time;

    if (elapsed < FRAME_DURATION) {
        return;
    }

    last_time = current_time - (elapsed % FRAME_DURATION);

    ui();

    if (game_state.game_running && !game_state.is_ad_playing) {
        if (game_state.match_status === 'playing' || game_state.match_status === 'victory' || game_state.match_status === 'game over') {
            if (game_state.time) {
                game_state.time.delta_time = 1 / TARGET_FPS;
                game_state.time.last_frame_time = current_time;
            }

            update_state();
            play();

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            draw();
        }
    }
}

export default game_loop;

