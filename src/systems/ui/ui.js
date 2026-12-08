import main_menu from './modules/main_menu.js';
import pause_menu from './modules/pause_menu.js';
import revive_menu from './modules/revive_menu.js';
import hud_timer from './modules/hud_timer.js';
import loading_screen from './modules/loading_screen.js';
import new_record from './modules/new_record.js';

function ui() {
    main_menu();
    pause_menu();
    revive_menu();
    hud_timer();
    loading_screen();
    new_record();
}

export default ui;

