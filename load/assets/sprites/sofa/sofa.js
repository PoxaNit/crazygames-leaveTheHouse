import sprites from '../../../../src/game_state/assets/sprites/sprites.js';

function sofa () {

    return new Promise((res, rej) => {

        const sofa_img = new Image();

        sofa_img.src = './assets/sprites/sofa/amandas-house-sofa-sheet.png';

        sofa_img.onload = () => {

            sprites.sofa = sofa_img;

            res();

        }

        sofa_img.onerror = () => rej('Error: sofa sprites couldn\'t be loaded');

    });

}

export default sofa;
