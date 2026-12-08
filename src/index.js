import load_assets from '../load/assets/load_assets.js';
import game_loop from './game_loop/game_loop.js';
import start_game from './game_state/start_game.js';
import game_state from './game_state/game_state.js';
import bind_inputs from './input/bind_inputs.js';

const btn_play = document.getElementById('btn-play');

if (window.CrazyGames?.SDK) {
    try {
        await window.CrazyGames.SDK.init();
        window.CrazyGames.SDK.game?.loadingStart();
    } catch (err) {
        console.warn('CrazyGames SDK init failed:', err);
    }
}

await load_assets();
game_state.game_loading = false;

if (btn_play) {
    btn_play.disabled = false;
    btn_play.textContent = 'PLAY';
}

bind_inputs();

start_game();

game_state.match_status = 'menu';

window.CrazyGames?.SDK?.game?.loadingStop();

game_loop();

