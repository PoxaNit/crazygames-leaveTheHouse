import game_state from '../game_state/game_state.js';

let matches_without_ad = 0;
const MATCHES_BEFORE_MIDGAME = 3;

function pause_for_ad() {
    game_state.is_ad_playing = true;

    if (game_state.assets?.sounds) {
        Object.values(game_state.assets.sounds).forEach(sound => {
            if (sound && !sound.paused) {
                sound.pause();
            }
        });
    }
}

function resume_after_ad() {
    game_state.is_ad_playing = false;
    if (game_state.time) {
        game_state.time.last_frame_time = performance.now();
    }
}

function show_rewarded_ad(on_reward, on_close) {
    const sdk_ad = window.CrazyGames?.SDK?.ad;

    if (!sdk_ad) {
        if (on_close) on_close();
        return;
    }

    sdk_ad.requestAd('rewarded', {
        adStarted: () => {
            pause_for_ad();
        },
        adFinished: () => {
            resume_after_ad();
            matches_without_ad = 0; // Reseta o contador pois o jogador viu um anúncio
            if (on_reward) on_reward();
        },
        adError: (error) => {
            console.warn('Rewarded ad unavailable:', error);
            resume_after_ad();
            if (on_close) on_close();
        }
    });
}

function show_midgame_ad_if_needed(on_complete) {
    matches_without_ad += 1;

    const sdk_ad = window.CrazyGames?.SDK?.ad;

    if (!sdk_ad || matches_without_ad < MATCHES_BEFORE_MIDGAME) {
        if (on_complete) on_complete();
        return;
    }

    matches_without_ad = 0;

    sdk_ad.requestAd('midgame', {
        adStarted: () => {
            pause_for_ad();
        },
        adFinished: () => {
            resume_after_ad();
            if (on_complete) on_complete();
        },
        adError: (error) => {
            console.warn('Midgame ad unavailable:', error);
            resume_after_ad();
            if (on_complete) on_complete();
        }
    });
}

export {
    show_rewarded_ad,
    show_midgame_ad_if_needed
};

