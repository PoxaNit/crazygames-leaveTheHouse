import player_running from './player_running/player_running.js';
import creaky_wood from './creaky_wood/creaky_wood.js';
import key_collecting from './key_collecting/key_collecting.js';
import screaming from './screaming/screaming.js';
import locked_door from './locked_door/locked_door.js';
import door_unlocked from './door_unlocked/door_unlocked.js';
import menu from './menu/menu.js';
import ambient from './ambient/ambient.js';
import breathing from './breathing/breathing.js';

async function load_sounds() {
    await player_running();
    await creaky_wood();
    await key_collecting();
    await screaming();
    await locked_door();
    await door_unlocked();
    await menu();
    await ambient();
    await breathing();

}

export default load_sounds;

