import game_state from './game_state.js';
import assets from './assets/assets.js';
import init_map_physics from './init_map_physics.js';
import map from './map/map.js';

const game_message = document.getElementById('game_message');

const canvas = document.getElementById('gameCanvas');

function start_game () {

    const keep_sound_muted = Boolean(game_state.sound_muted);
    const keep_music_muted = Boolean(game_state.music_muted);
    const keep_show_timer = Boolean(game_state.show_timer);
    const keep_game_loading = game_state.game_loading !== undefined ? Boolean(game_state.game_loading) : true;

    let saved_best = game_state.time?.best_match_time ?? null;
    if (typeof saved_best !== 'number') {
        try {
            const stored_best = localStorage.getItem('amandas_house_best_match_time');
            if (stored_best !== null && stored_best !== '' && !Number.isNaN(Number(stored_best))) {
                saved_best = Number(stored_best);
            }
        } catch {}
    }

    let saved_last = game_state.time?.last_match_time ?? null;
    if (typeof saved_last !== 'number') {
        try {
            const stored_last = localStorage.getItem('amandas_house_last_match_time');
            if (stored_last !== null && stored_last !== '' && !Number.isNaN(Number(stored_last))) {
                saved_last = Number(stored_last);
            }
        } catch {}
    }

    game_message.textContent = '';

    const map_copy = structuredClone(map);

    const standard_game_state = {
      is_ad_playing: false,
      is_new_record: null,
      revived: false,
      collected_keys: [], // ex: [[row, col], ...]
      total_keys: 10,
      sound_muted: keep_sound_muted,
      music_muted: keep_music_muted,
      game_loading: keep_game_loading,
      game_running: true,
      match_status: 'menu', // menu, playing, victory, game over, paused
      paused_sound: [],
      show_timer: keep_show_timer,
      solid_tiles: [1, 6, 7, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41], // to define obstacles
      time: {
	last_frame_time: performance.now(),
	delta_time: 0,
	patrol_timer: 0,
	last_player_position_timer: 0,
	game_over_timer: 0,
	victory_timer: 0,
	creaky_wood_timer: 0,
	revive_menu_timer: 5, // seconds
	match_timer: 0,
        best_match_time: saved_best,
	last_match_time: saved_last
      },
      assets: assets,
      map: map_copy,
      player: {
	moveable: true,
	drawable: true,
	entity_type: 'player',
	collected_key: false,
	x: 32 * 34,
	y: 32 * 39,
        width: 32,
        height: 32,
	base_velocity: 1.5,
        velocity: 1.5,
	running_velocity: 4,
	state: {
	  action: 'standing',
	  directions: []
	}
      },
      monster: {
	moveable: true,
	drawable: true,
	entity_type: 'not_player',
	x: 32 * 55,
	y: 32 * 7,
        width: 32,
        height: 32,
	base_velocity: 3,
        velocity: 3,
	running_velocity: 6,
	movement_type: 'pathfinding', // defines how to move entity on the map. values: [pathfinding, contextual_navigation]
	patrol_tiles: null, // [{row: 0, col: 0, x: 0, y: 0}, ...]
	getting_around_obstacle: {
	  active: false,
	  left: false,
	  right: false,
	  up: false,
	  down: false,
	  saved_direction: null,
	  obstacle: {
	    x: null,
	    y: null,
	    width: null,
	    height: null,
	  },
	  action_type: null // seeking_entry / contouring_perimeter / escaping_compartiment
	},
	target_area: {
	  active:  false,
	  type: '',
	  x: 0,
	  y: 0,
	  width: 0,
	  height: 0,
	  path: []
	},
        state: {
          action: 'walking',
          direction: null,
	  task: 'patrolling'
        }
      },
      keys: null,
      obstacles: [],
      bells: [
	{
	  x: 466,
	  y: 200,
	  width: 15,
	  height: 15
	}
      ],
      door: {
	active: false,
	x: 0,
	y: 0,
	width: 55,
	height: 55
      }
  };

    Object.assign(game_state, standard_game_state);

//    init_map_physics();

}

export default start_game;
