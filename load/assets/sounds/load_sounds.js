import player_running from './player_running/player_running.js';
import creaky_wood from './creaky_wood/creaky_wood.js';
import key_collecting from './key_collecting/key_collecting.js';
import screaming from './screaming/screaming.js';

async function load_sounds () {

    await player_running();

    await creaky_wood();

    await key_collecting();

    await screaming();

}

export default load_sounds;
