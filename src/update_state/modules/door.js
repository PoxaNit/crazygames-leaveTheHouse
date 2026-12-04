import game_state from '../../game_state/game_state.js';
import check_tile_collision from '../../systems/collisions/check_tile_collision.js';

let game_message2_timer = 0;
let must_show_game_message2 = false;

function door() {
    const game_message = document.getElementById('game_message');
    const game_message2 = document.getElementById('game_message2');
    const new_record_el = document.getElementById('new-record-text');

    const player = game_state.player;
    const layout = game_state.map.layout;
    const solid_tiles = game_state.solid_tiles;

    if (game_state.match_status !== 'playing' && must_show_game_message2) {
        if (game_message2) game_message2.textContent = '';
        must_show_game_message2 = false;
        game_message2_timer = 0;
    }

    if (game_state.keys === 0 && (solid_tiles.includes(6) || solid_tiles.includes(7))) {
        for (let r = 0; r < layout.length; r++) {
            for (let c = 0; c < layout[r].length; c++) {
                if (layout[r][c] === 6) layout[r][c] = 8;
                if (layout[r][c] === 7) layout[r][c] = 9;
            }
        }
    }

    if (check_tile_collision(player, 8) || check_tile_collision(player, 9)) {
        if (game_message2) game_message2.textContent = '';
        must_show_game_message2 = false;
        game_message2_timer = 0;

        game_state.time.victory_timer += game_state.time.delta_time;

        if (game_state.match_status === 'playing') {
            window.CrazyGames?.SDK?.game?.gameplayStop?.();
            game_state.match_status = 'victory';

            const final_time = Math.floor(game_state.time.match_timer);
            game_state.time.last_match_time = final_time;
            try {
                localStorage.setItem('amandas_house_last_match_time', String(final_time));
            } catch {}

            const current_best = typeof game_state.time.best_match_time === 'number'
                ? Math.floor(game_state.time.best_match_time)
                : null;

            if (current_best === null || final_time < current_best) {
                game_state.time.best_match_time = final_time;
                game_state.is_new_record = true;
                try {
                    localStorage.setItem('amandas_house_best_match_time', String(final_time));
                } catch {}
            } else {
                game_state.is_new_record = false;
            }
        }

        if (game_message) game_message.textContent = 'Victory!';
        if (new_record_el) {
            new_record_el.style.display = game_state.is_new_record ? 'block' : 'none';
        }

        game_state.player.moveable = false;
        game_state.monster.drawable = false;
        game_state.monster.moveable = false;
        game_state.map.drawable = false;

        if (game_state.time.victory_timer >= 3.0) {
            if (new_record_el) new_record_el.style.display = 'none';
            game_state.is_new_record = false;
            game_state.match_status = 'menu';
        }
        return;
    }

    const player_probe = {
        ...player,
        y: player.y + 4
    };

    const is_touching_locked_door =
        check_tile_collision(player_probe, 6) ||
        check_tile_collision(player_probe, 7);

    const is_pushing_down =
        (player.state.action === 'walking' || player.state.action === 'running') &&
        player.state.directions.includes('down');

    if (is_touching_locked_door && is_pushing_down) {
        game_message2_timer = 0;
        must_show_game_message2 = true;
        if (game_message2) {
            game_message2.textContent = 'The Door is Locked!';
        }
    }

    if (must_show_game_message2) {
        game_message2_timer += game_state.time.delta_time;

        if (game_message2_timer >= 2.0) {
            if (game_message2) game_message2.textContent = '';
            must_show_game_message2 = false;
            game_message2_timer = 0;
        }
    }
}

export default door;

