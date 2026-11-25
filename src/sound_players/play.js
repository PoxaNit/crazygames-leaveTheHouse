import game_state from '../game_state/game_state.js';
import player_running from './player_running/player_running.js';
import creaky_wood from './creaky_wood/creaky_wood.js';
import key_collecting from './key_collecting/key_collecting.js';
import screaming from './screaming/screaming.js';

const game_message = document.getElementById('game_message');

function play () {

    if (game_state.audio_muted) return;

    player_running();

    creaky_wood();

    key_collecting();

    screaming();

}

export default play;
