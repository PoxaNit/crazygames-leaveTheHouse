import game_state from '../game_state/game_state.js';
import player_running from './player_running/player_running.js';
import creaky_wood from './creaky_wood/creaky_wood.js';
import key_collecting from './key_collecting/key_collecting.js';
import screaming from './screaming/screaming.js';
import locked_door from './locked_door/locked_door.js';
import door_unlocked from './door_unlocked/door_unlocked.js';
import menu from './menu/menu.js';
import ambient from './ambient/ambient.js';
import breathing from './breathing/breathing.js';

function play() {
    if (!game_state.sound_muted) {
        player_running();
        creaky_wood();
        key_collecting();
        screaming();
        locked_door();
        door_unlocked();
	breathing();
    }

    if (!game_state.music_muted) {
        menu();
        ambient();
    }

}

export default play;

