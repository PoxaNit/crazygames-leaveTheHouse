import game_state from '../../game_state/game_state.js';
import check_tile_collision from '../../systems/collisions/check_tile_collision.js';

const game_message = document.getElementById('game_message');

const game_message2 = document.getElementById('game_message2');

let game_message2_timer = 0;

let must_show_game_message2 = false;

function door () {

    let player = game_state.player;

    let layout = game_state.map.layout;

    let solid_tiles = game_state.solid_tiles;

    if (game_state.keys === 0 && (solid_tiles.includes(6) || solid_tiles.includes(7))) {

        for (let r = 0; r < layout.length; r++) {

	    for (let c = 0; c < layout[r].length; c++) {

	        if (layout[r][c] === 6) layout[r][c] = 8;

	        if (layout[r][c] === 7) layout[r][c] = 9;

	    }

        }

    }

    if (
	check_tile_collision(player, 8) ||
	check_tile_collision(player, 9)
    ) {

	game_state.time.victory_timer += game_state.time.delta_time;

	if (game_state.match_status === 'playing') {

	    window.CrazyGames?.SDK?.game?.gameplayStop();

	    game_state.match_status = 'victory';

	}

	game_message.textContent = 'Victory!';

	game_state.player.moveable = false;

	game_state.monster.drawable = false;

	game_state.monster.moveable = false;

	game_state.map.drawable = false;

	if (game_state.time.victory_timer >= 3.0) {

	    game_state.match_status = 'menu';

	}

    } else if (
	check_tile_collision(player, 6) ||
	check_tile_collision(player, 7)
    ) {

	if ((game_state.player.state.action === 'walking' || game_state.player.state.action === 'running') && game_state.player.state.direction.includes('down')) {

	    game_message2_timer = 0;
console.log('The Door is Locked!')
	    game_message2.textContent = 'The Door is Locked!';

	    must_show_game_message2 = true;

	} else if (must_show_game_message2) {

	    game_message2_timer += game_state.time.delta_time;

	    if (game_message2_timer >= 2.0) {

	        game_message2.textContent = '';

	        must_show_game_message2 = false;

	    }

	}

    }


}

export default door;
