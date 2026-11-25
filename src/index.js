import load_assets from '../load/assets/load_assets.js';
import game_loop from './game_loop/game_loop.js';
import bind_inputs from './input/bind_inputs.js';

if (window.CrazyGames?.SDK) {
    try {
        await window.CrazyGames.SDK.init();
        window.CrazyGames.SDK.game?.loadingStart();
    } catch (err) {
        console.warn('CrazyGames SDK init failed:', err);
    }
}

await load_assets();

bind_inputs();

setTimeout(() => window.CrazyGames?.SDK?.game?.loadingStop(), 1200);

game_loop();

