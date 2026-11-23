import game_state from '../game_state/game_state.js';
import { show_rewarded_ad } from '../sdk/ad_manager.js';

const btn_revive = document.getElementById('btn-revive');
const btn_skip_revive = document.getElementById('btn-skip-revive');
const revive_menu = document.getElementById('revive-menu');
const game_message = document.getElementById('game_message');

function revive_player() {
    if (game_message) game_message.textContent = '';

    game_state.time.game_over_timer = 0;
    game_state.time.revive_menu_timer = 5.0;

    game_state.player.x = 32 * 34;
    game_state.player.y = 32 * 39;
    game_state.player.drawable = true;
    game_state.player.moveable = true;

    game_state.monster.x = 32 * 55;
    game_state.monster.y = 32 * 7;
    game_state.monster.moveable = true;
    game_state.monster.state.action = 'walking';
    game_state.monster.state.task = 'patrolling';

    game_state.map.drawable = true;
    game_state.match_status = 'playing';
}

function bind_revive_menu() {
    btn_skip_revive?.addEventListener('click', () => {
        btn_skip_revive.blur();
        game_state.time.revive_menu_timer = 0;
    });

    btn_revive?.addEventListener('click', () => {
        btn_revive.blur();
        if (revive_menu) revive_menu.style.display = 'none';

        show_rewarded_ad(
            () => revive_player(),
            () => {
                game_state.time.revive_menu_timer = 0;
            }
        );
    });
}

export default bind_revive_menu;

