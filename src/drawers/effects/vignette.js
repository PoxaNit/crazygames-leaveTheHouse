import game_state from '../../game_state/game_state.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas?.getContext('2d');

function vignette() {
    if (!ctx || !canvas) return;
    if (!game_state.map?.drawable) return;
    if (!game_state.map?.effects?.vignette) return;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const inner_radius = canvas.width * 0.34;
    const outer_radius = canvas.width * 0.65;

    const gradient = ctx.createRadialGradient(cx, cy, inner_radius, cx, cy, outer_radius);
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
    gradient.addColorStop(0.65, 'rgba(10, 5, 5, 0.28)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0.68)');

    ctx.save();
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
}

export default vignette;

