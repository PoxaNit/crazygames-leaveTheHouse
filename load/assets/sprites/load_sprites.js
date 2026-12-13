import floor from './floor/floor.js';
import wall from './wall/wall.js';
import key from './key/key.js';
import carpet from './carpet/carpet.js';
import cactus from './plants/cactus/cactus.js';
import table from './table/table.js';
import chair from './chair/chair.js';
import door from './door/door.js';
import bed from './bed/bed.js';
import stove from './stove/stove.js';
import amanda from './amanda/amanda.js';
import player from './player/player.js';
import counter from './counter/counter.js';
import sofa from './sofa/sofa.js';

async function load_sprites () {

    await floor();

    await wall();

    await key();

    await carpet();

    await cactus();

    await table();

    await chair();

    await door();

    await bed();

    await stove();

    await amanda();

    await player();

    await counter();

    await sofa();

}

export default load_sprites;
