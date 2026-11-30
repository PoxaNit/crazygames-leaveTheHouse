import game_state from '../../game_state/game_state.js';
import check_tile_collision from '../../systems/collisions/check_tile_collision.js';

const game_message = document.getElementById('game_message');

function keys () {

    if (game_state.match_status !== 'playing') return;

    const keys = check_tile_collision(game_state.player, 4);

    if (keys) {

	game_state.player.collected_key = true;

	keys.forEach(k => {

	    game_state.map.layout[k.row][k.col] = 0;
	    game_state.collected_keys.push([k.row, k.col]);

	});

    } else if (game_state.player.collected_key) game_state.player.collected_key = false;

    const number_keys = game_state.map.layout.flat().filter(tile => tile === 4).length;

    game_state.keys = number_keys;

    if (game_state.keys > 0) game_message.textContent = `Keys: ${game_state.collected_keys.length}/${game_state.total_keys}`;

    else game_message.textContent = 'Go to the Door!';

}

export default keys;
