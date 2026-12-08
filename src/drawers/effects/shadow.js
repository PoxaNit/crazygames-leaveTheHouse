import game_state from '../../game_state/game_state.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas?.getContext('2d');

function draw_entity_shadow(entity, camera) {
    if (!entity || !entity.drawable) return;

    const screen_x = entity.x - camera.x + entity.width / 2;
    const screen_y = entity.y - camera.y + entity.height - 4;
    const radius_x = entity.width * 0.36;
    const radius_y = entity.height * 0.14;

    ctx.beginPath();
    ctx.ellipse(screen_x, screen_y, radius_x, radius_y, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.fill();
}

function shadow() {
    if (!ctx || !game_state.camera) return;

    const effects = game_state.map?.effects;
    if (!effects?.shadow && !effects?.shadows) return;

    ctx.save();
    draw_entity_shadow(game_state.player, game_state.camera);
    draw_entity_shadow(game_state.monster, game_state.camera);
    ctx.restore();
}

export default shadow;

