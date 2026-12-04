import game_state from '../game_state/game_state.js';
import start_game from '../game_state/start_game.js';

const btn_play = document.getElementById('btn-play');
const btn_sound = document.getElementById('btn-sound');
const btn_timer = document.getElementById('btn-timer');

function update_sound_ui() {
    if (btn_sound) {
        btn_sound.textContent = game_state.audio_muted ? 'SOUND: OFF' : 'SOUND: ON';
    }
}

function update_timer_ui() {
    if (btn_timer) {
        btn_timer.textContent = game_state.show_timer ? 'TIMER: ON' : 'TIMER: OFF';
    }
}

function unlock_all_sounds() {
    if (!game_state.assets?.sounds) return;

    Object.values(game_state.assets.sounds).forEach(sound => {
        if (!sound) return;

        sound.muted = false;
        sound.volume = 0;

        const play_promise = sound.play();
        if (play_promise !== undefined) {
            play_promise
                .then(() => {
                    sound.pause();
                    sound.currentTime = 0;
                    sound.volume = 1;
                })
                .catch(() => {
                    sound.volume = 1;
                });
        } else {
            sound.volume = 1;
        }
    });
}

function set_audio_muted(muted) {
    game_state.audio_muted = Boolean(muted);
    update_sound_ui();

    if (game_state.assets?.sounds) {
        Object.values(game_state.assets.sounds).forEach(sound => {
            if (!sound) return;

            if (game_state.audio_muted) {
                if (!sound.paused) sound.pause();
            } else {
                sound.muted = false;
                sound.volume = 1;
            }
        });
    }

    if (!game_state.audio_muted) {
        unlock_all_sounds();
    }
}

function bind_main_menu() {
    game_state.audio_muted = false;
    game_state.show_timer = Boolean(game_state.show_timer);

    btn_play?.addEventListener('click', () => {
        btn_play.blur();

	const keep_show_timer = game_state.show_timer;

        start_game();

        game_state.show_timer = keep_show_timer;

        if (!game_state.audio_muted) {
            unlock_all_sounds();
        }

        game_state.match_status = 'playing';
        window.CrazyGames?.SDK?.game?.gameplayStart?.();
    });

    btn_sound?.addEventListener('click', () => {
        btn_sound.blur();
        set_audio_muted(!game_state.audio_muted);
    });

    btn_timer?.addEventListener('click', () => {
        btn_timer.blur();
        game_state.show_timer = !game_state.show_timer;
        update_timer_ui();
    });

    try {
        const sdk_game = window.CrazyGames?.SDK?.game;
        if (sdk_game) {
            if (sdk_game.settings?.muteAudio === true) {
                set_audio_muted(true);
            }

            sdk_game.addSettingsChangeListener?.((settings) => {
                if (typeof settings?.muteAudio === 'boolean') {
                    set_audio_muted(settings.muteAudio);
                }
            });
        }
    } catch (err) {
        console.warn('SDK settings skipped:', err.message);
    }

    update_sound_ui();
    update_timer_ui();
}

export default bind_main_menu;

