import input_state from '../../input/input_state/input_state.js';
import game_state from '../../game_state/game_state.js';
import entity_is_in_area from '../../systems/collisions/entity_is_in_area.js';
import process_movement from '../../systems/movement/process_movement.js';
import { show_midgame_ad_if_needed } from '../../sdk/ad_manager.js';

const game_message = document.getElementById('game_message');
const revive_menu = document.getElementById('revive-menu');

const revive_timer_text = document.getElementById('revive-timer-text');

function monster () {


    process_movement(game_state.monster);


    if (game_state.monster.state.task === 'chasing' && game_state.monster.target_area.type === 'last_player_position') {

        const x = game_state.monster.target_area.x;

        const y = game_state.monster.target_area.y;

        const w = game_state.monster.target_area.width;

        const h = game_state.monster.target_area.height;

	game_state.time.last_player_position_timer += game_state.time.delta_time;

        if (entity_is_in_area(game_state.monster, x, y, w, h) && game_state.time.last_player_position_timer >= 10.0) {

            game_state.monster.state.task = 'patrolling';

            game_state.monster.target_area.active = false;

	    game_state.time.patrol_timer = 0;

        }

    }

    if (
	game_state.monster.x < (game_state.player.x + game_state.player.width) &&
	game_state.monster.y < (game_state.player.y + game_state.player.height) &&
	(game_state.monster.x + game_state.monster.width) > game_state.player.x &&
	(game_state.monster.y + game_state.monster.height) > game_state.player.y
    ) {

        if (game_state.monster.state.action !== 'captured_player') {
            window.CrazyGames?.SDK?.game?.gameplayStop();
            game_state.monster.state.action = 'captured_player';
        }

    };

    if (game_state.monster.state.action === 'captured_player') {

	game_state.match_status = 'game over';

	game_state.monster.moveable = false;

	game_state.map.drawable = false;

	game_state.player.drawable = false;

	game_state.player.moveable = false;

	game_message.textContent = 'Game Over!';

	game_state.time.game_over_timer += game_state.time.delta_time;


        if (game_state.time.game_over_timer >= 2.5) {

	    if (!game_state.revived) revive_menu.style.display = 'flex';

	    game_state.time.revive_menu_timer -= game_state.time.delta_time;


	    const seconds_left = Math.max(0, Math.ceil(game_state.time.revive_menu_timer));

	    revive_timer_text.textContent = `Closing in ${seconds_left}s...`;

	    if (game_state.time.revive_menu_timer <= 0.0) {

	    	revive_menu.style.display = 'none';

//	        show_midgame_ad_if_needed(() => {});

		game_state.match_status = 'menu';

	    } else if (game_state.revived) {

		game_state.match_status = 'menu';

//	        show_midgame_ad_if_needed(() => {});

	    }

        }

    }

}

export default monster;

