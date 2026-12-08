import map_drawer from './map_drawer/map_drawer.js';
import player_draw from './player_drawer/player_drawer.js';
import monster_drawer from './monster_drawer/monster_drawer.js';
import shadow from './effects/shadow.js'
import vignette from './effects/vignette.js';

function draw () {

    map_drawer();

//    shadow();

    monster_drawer();

    player_draw();

    vignette();

}

export default draw;
