import update_state from '../update_state/update_state.js';
import draw from '../drawers/draw.js';
import play from '../sound_players/play.js';
import game_state from '../game_state/game_state.js';

const canvas = document.getElementById('gameCanvas');

const ctx = canvas.getContext('2d');

function game_loop () {


    if (game_state.time) {
        // 1. Pega o milissegundo atual do computador
        const current_time = performance.now();

        // 2. Calcula a diferença e transforma em segundos
        game_state.time.delta_time = (current_time - game_state.time.last_frame_time) / 1000;

        // 3. Atualiza o carimbo para o próximo frame
        game_state.time.last_frame_time = current_time;
    }



    if (game_state.game_running && !game_state.is_ad_playing) {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

	if (game_state.match_status === 'menu') {

	}

	else if (game_state.match_status === 'playing' || game_state.match_status === 'victory' || game_state.match_status === 'game over') {

	    update_state();

	    draw();

	    play();

	}

    }

    requestAnimationFrame(game_loop);

}

export default game_loop;
