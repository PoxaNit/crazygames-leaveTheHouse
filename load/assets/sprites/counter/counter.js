import sprites from '../../../../src/game_state/assets/sprites/sprites.js';

function counter () {

    return new Promise((res, rej) => {

	const counter_img = new Image();

	counter_img.src = './assets/sprites/counter/amandas-house-kitchen-counter.png';

	counter_img.onload = () => {

	    sprites.counter = counter_img;

	    res();

	}

	counter_img.onerror = () => rej('Error: counter sprites couldn\'t be loaded');

    });

}

export default counter;
