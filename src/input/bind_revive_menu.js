import game_state from '../game_state/game_state.js';
import start_game from '../game_state/start_game.js';
import { show_rewarded_ad } from '../sdk/ad_manager.js';

const btn_revive = document.getElementById('btn-revive');
const btn_skip_revive = document.getElementById('btn-skip-revive');

function bind_revive_menu() {
    btn_skip_revive?.addEventListener('click', () => {
        btn_skip_revive.blur();
        game_state.time.revive_menu_timer = 0;
    });

    btn_revive?.addEventListener('click', () => {
        btn_revive.blur();

        const saved_keys = [...game_state.collected_keys];
        const saved_show_timer = game_state.show_timer;
        const saved_match_timer = game_state.time.match_timer;

//        show_rewarded_ad(
//            () => {
                start_game();

                saved_keys.forEach(([row, col]) => {
                    game_state.map.layout[row][col] = 0;
                });

                game_state.collected_keys = saved_keys;
                game_state.show_timer = saved_show_timer;
                game_state.time.match_timer = saved_match_timer;
                game_state.revived = true;
                game_state.match_status = 'playing';
                window.CrazyGames?.SDK?.game?.gameplayStart?.();
//            },
//            () => {
                game_state.time.revive_menu_timer = 0;
//            }
//        );
    });
}

export default bind_revive_menu;

