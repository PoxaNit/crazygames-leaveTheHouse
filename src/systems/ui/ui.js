import main_menu from './modules/main_menu.js';
import pause_menu from './modules/pause_menu.js';
import revive_menu from './modules/revive_menu.js';
import hud_timer from './modules/hud_timer.js';

function ui() {
    main_menu();
    pause_menu();
    revive_menu();
    hud_timer();
}

export default ui;

