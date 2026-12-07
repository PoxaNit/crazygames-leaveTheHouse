import game_state from '../game_state/game_state.js';
import start_game from '../game_state/start_game.js';

const btn_play = document.getElementById('btn-play');
const btn_sound = document.getElementById('btn-sound');
const btn_music = document.getElementById('btn-music');
const btn_timer = document.getElementById('btn-timer');

const MUSIC_KEYS = ['menu', 'ambient_1', 'ambient_2'];
const MUSIC_VOLUME = 0.30;

function is_music_key(key) {
    return MUSIC_KEYS.includes(key);
}

function update_sound_ui() {
    if (btn_sound) {
        btn_sound.textContent = game_state.sound_muted ? 'SOUND: OFF' : 'SOUND: ON';
    }
}

function update_music_ui() {
    if (btn_music) {
        btn_music.textContent = game_state.music_muted ? 'MUSIC: OFF' : 'MUSIC: ON';
    }
}

function update_timer_ui() {
    if (btn_timer) {
        btn_timer.textContent = game_state.show_timer ? 'TIMER: ON' : 'TIMER: OFF';
    }
}

function unlock_sounds(only_music = false) {
    if (!game_state.assets?.sounds) return;

    Object.entries(game_state.assets.sounds).forEach(([key, sound]) => {
        if (!sound) return;

        const is_music = is_music_key(key);
        if (only_music !== is_music) return;

        // Evita interromper ou zerar uma música que já está tocando no menu
        if (is_music && !sound.paused) return;

        const target_volume = is_music ? MUSIC_VOLUME : 1;
        sound.muted = false;
        sound.volume = 0;

        const play_promise = sound.play();
        if (play_promise !== undefined) {
            play_promise
                .then(() => {
                    sound.pause();
                    if (!is_music) sound.currentTime = 0;
                    sound.volume = target_volume;
                })
                .catch(() => {
                    sound.volume = target_volume;
                });
        } else {
            sound.volume = target_volume;
        }
    });
}

function set_audio_muted(muted) {
    game_state.sound_muted = Boolean(muted);
    update_sound_ui();

    if (game_state.assets?.sounds) {
        Object.entries(game_state.assets.sounds).forEach(([key, sound]) => {
            if (!sound || is_music_key(key)) return;

            if (game_state.sound_muted) {
                if (!sound.paused) sound.pause();
            } else {
                sound.muted = false;
                sound.volume = 1;
            }
        });
    }

    if (!game_state.sound_muted) {
        unlock_sounds(false);
    }
}

function set_music_muted(muted) {
    game_state.music_muted = Boolean(muted);
    update_music_ui();

    if (game_state.assets?.sounds) {
        Object.entries(game_state.assets.sounds).forEach(([key, sound]) => {
            if (!sound || !is_music_key(key)) return;

            if (game_state.music_muted) {
                if (!sound.paused) sound.pause();
            } else {
                sound.muted = false;
                sound.volume = MUSIC_VOLUME;
            }
        });
    }

    if (!game_state.music_muted) {
        unlock_sounds(true);
    }
}

function bind_main_menu() {
    game_state.sound_muted = Boolean(game_state.sound_muted);
    game_state.music_muted = Boolean(game_state.music_muted);
    game_state.show_timer = Boolean(game_state.show_timer);

    btn_play?.addEventListener('click', () => {
        btn_play.blur();

        start_game();

        if (!game_state.sound_muted) {
            unlock_sounds(false);
        }
        if (!game_state.music_muted) {
            unlock_sounds(true);
        }

        game_state.match_status = 'playing';
        window.CrazyGames?.SDK?.game?.gameplayStart?.();
    });

    btn_sound?.addEventListener('click', () => {
        btn_sound.blur();
        set_audio_muted(!game_state.sound_muted);
    });

    btn_music?.addEventListener('click', () => {
        btn_music.blur();
        set_music_muted(!game_state.music_muted);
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
                set_music_muted(true);
            }

            sdk_game.addSettingsChangeListener?.((settings) => {
                if (typeof settings?.muteAudio === 'boolean') {
                    set_audio_muted(settings.muteAudio);
                    set_music_muted(settings.muteAudio);
                }
            });
        }
    } catch (err) {
        console.warn('SDK settings skipped:', err.message);
    }

    update_sound_ui();
    update_music_ui();
    update_timer_ui();
}

export default bind_main_menu;

