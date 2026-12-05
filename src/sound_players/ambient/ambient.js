import game_state from '../../game_state/game_state.js';

let chosen_track_key = null;

function ambient() {
    const sounds = game_state.assets?.sounds;
    if (!sounds) return;

    if (game_state.match_status === 'playing') {
        if (!chosen_track_key) {
            chosen_track_key = Math.random() < 0.5 ? 'ambient_1' : 'ambient_2';
        }

        const sound = sounds[chosen_track_key];
        if (!sound) return;

        if (!game_state.audio_muted) {
            if (sound.paused) {
                sound.volume = 0.35;
                sound.play().catch(() => {});
            }
        } else if (!sound.paused) {
            sound.pause();
        }
        return;
    }

    // Durante 'paused', mantém a música escolhida e a posição atual (pause() já pausa o áudio)
    if (game_state.match_status === 'paused') {
        return;
    }

    // Durante 'game over', mantém chosen_track_key caso o jogador clique em REVIVE,
    // mas pausa o áudio enquanto a cutscene/menu de revive está na tela
    if (game_state.match_status === 'game over') {
        if (chosen_track_key && sounds[chosen_track_key] && !sounds[chosen_track_key].paused) {
            sounds[chosen_track_key].pause();
        }
        return;
    }

    // Em 'menu' ou 'victory': para, zera o tempo e limpa o sorteio para a próxima partida
    if (chosen_track_key && sounds[chosen_track_key]) {
        const sound = sounds[chosen_track_key];
        if (!sound.paused) sound.pause();
        sound.currentTime = 0;
    }
    chosen_track_key = null;
}

export default ambient;

