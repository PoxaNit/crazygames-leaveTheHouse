import game_state from '../../game_state/game_state.js';
import check_tile_collision from '../../systems/collisions/check_tile_collision.js';

let is_locked_door_active = false;
let locked_door_timer = 0;

function locked_door() {
    if (game_state.match_status !== 'playing') {
        is_locked_door_active = false;
        locked_door_timer = 0;
        return;
    }

    const player = game_state.player;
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
        if (!is_locked_door_active && !game_state.audio_muted) {
            const sound = game_state.assets?.sounds?.locked_door;
            if (sound) {
                sound.currentTime = 0;
                sound.play().catch(() => {});
            }
        }
        is_locked_door_active = true;
        locked_door_timer = 0;
    }

    if (is_locked_door_active) {
        locked_door_timer += game_state.time.delta_time;
        if (locked_door_timer >= 2.0) {
            is_locked_door_active = false;
            locked_door_timer = 0;
        }
    }
}

export default locked_door;

