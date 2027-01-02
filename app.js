/* ==========================================================================
   The Elemental Deck — Main Application Engine (v2.0.0 — Mythic Editorial)
   Fleur de Dance Studio • Strictly <= 3 Focus Elements • Pure 1 & Unified Trio
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'elemental-deck-studio-prefs-v3';
  const SAVED_COMBOS_KEY = 'elemental-deck-saved-combos-v1';
  const AudioEngine = window.ElementalAudio;

  // --------------------------------------------------------------------------
  // 1. Prompt Database & Minimalist Iconography
  // --------------------------------------------------------------------------
  const PROMPT_DB = {
    elements: [
      {
        name: 'Earth',
        color: '#d47a4e',
        cue: 'Heavy · Grounded · Bound',
        imagery: [
          'Push into the floor',
          'Sink your weight like warm clay',
          'Root every step into stone',
          'Press through dense, steady resistance',
          'Anchor low and pour downward',
          'Carve heavy tracks across the floor'
        ],
        art: 'assets/earth.jpg',
        sensory: 'Dense, rooted, and weighted, as if your bones are drawn deeply into dark stone and warm clay.',
        examples: [
          'Sink slowly into a deep plié or weighted floor lunge with steady downward pressure.',
          'Drag a foot, hip, or palm through space as though pushing heavy sand.',
          'Partner / Contact: Root into a shared counterbalance or lean steady weight into your partner.'
        ]
      },
      {
        name: 'Water',
        color: '#3a9db3',
        cue: 'Flowing · Continuous · Curved',
        imagery: [
          'Melt the joints',
          'Pour weight from rib to wrist',
          'Ripple like a continuous wave',
          'Trace figure-eights with zero hard stops',
          'Let every curve spill into the next',
          'Glide effortlessly around every edge'
        ],
        art: 'assets/water.jpg',
        sensory: 'Seamless, rounded, and liquid, pouring momentum from one joint to the next without hard edges.',
        examples: [
          'Ripple a wave continuously from pelvis through ribs, shoulders, elbows, and fingertips.',
          'Trace figure-eights and smooth spirals while letting weight shift effortlessly.',
          'Partner / Contact: Roll smoothly around a partner frame or pour weight through continuous contact.'
        ]
      },
      {
        name: 'Fire',
        color: '#e55a3c',
        cue: 'Sudden · Sharp · Explosive',
        imagery: [
          'Sparks & quick rebounds',
          'Snap outward and recoil fast',
          'Strike crisp accents on the air',
          'Ignite sudden directional bursts',
          'Slice clean angles with electric heat',
          'Crack and rebound like live embers'
        ],
        art: 'assets/fire.jpg',
        sensory: 'Electric, crisp, and immediate, igniting sudden bursts of energy with decisive stops and rebounds.',
        examples: [
          'Snap a shoulder, rib, or knee into a sharp directional accent and rebound instantly.',
          'Launch into quick percussive weight transfers, kicks, or staccato angular shapes.',
          'Partner / Contact: Trade quick rhythmic hits, snappy redirects, or crisp frame accents.'
        ]
      },
      {
        name: 'Air',
        color: '#9ac4dc',
        cue: 'Light · Buoyant · Suspended',
        imagery: [
          'Float & hover',
          'Lift from the sternum like mist',
          'Drift on whisper-soft, buoyant steps',
          'Hang weightlessly at the top of breath',
          'Billow lightly like silk in wind',
          'Skim across the floor without sound'
        ],
        art: 'assets/air.jpg',
        sensory: 'Weightless, lifted, and breath-filled, like drifting mist rising softly off the floor.',
        examples: [
          'Lift from the sternum and glide across the room on whisper-soft, buoyant steps.',
          'Float an arm or leg upward and let it hover briefly at the top of a breath before releasing.',
          'Partner / Contact: Orbit lightly around a partner with airy spacing and effortless lift.'
        ]
      },
      {
        name: 'Aether',
        color: '#9680cc',
        cue: 'Expansive · Still · Perimeter',
        imagery: [
          'Move the space around you',
          'Carve the outer edge of your reach',
          'Sense the full room and perimeter',
          'Let tiny shifts echo into space',
          'Hold wide, luminous, alert stillness',
          'Shape the air beyond your fingertips'
        ],
        art: 'assets/aether.jpg',
        sensory: 'Vast, quiet, and perimeter-aware, sensing the whole room and sculpting the air around your body.',
        examples: [
          'Reach to the outer edges of your kinesphere as if gently carving the space around you.',
          'Hold spacious, alert stillness and let tiny micro-shifts echo across the room.',
          'Partner / Contact: Respond to magnetic distance and shared space before ever touching.'
        ]
      }
    ],
    bodyCenters: [
      'Ribs',
      'Pelvis',
      'Sternum',
      'Shoulders',
      'Wrists',
      'Elbows',
      'Crown of Head',
      'Knees',
      'Ankles / Feet',
      'Shoulder Blades',
      'Lower Back',
      'Full Body'
    ],
    bodyCenterCues: {
      'Ribs': 'Let your ribcage initiate every curve and redirect',
      'Pelvis': 'Pour weight and direction straight from your center',
      'Sternum': 'Lead the room from your breastbone and heart space',
      'Shoulders': 'Speak through lifts, rolls, and soft releases',
      'Wrists': 'Paint pathways through the air from your wrists first',
      'Elbows': 'Carve space and steer turns from your elbows',
      'Crown of Head': 'Suspend upward and let the top of your head steer',
      'Knees': 'Soften, bend, and redirect levels through your knees',
      'Ankles / Feet': 'Root, roll, and rebound from the floor up',
      'Shoulder Blades': 'Glide your back wide—move from behind your heart',
      'Lower Back': 'Breathe space into your lumbar and spiral gently',
      'Full Body': 'Move as one connected wave from floor to fingertips'
    },
    dynamics: [
      {
        name: 'Sustained',
        cues: [
          'Smooth, unbroken flow through honey',
          'One steady speed from start to finish',
          'Pour continuous energy with zero pauses',
          'Glide seamlessly through warm water',
          'Keep momentum even and unhurried'
        ],
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 12 C18 9, 46 15, 60 12"/></svg>`,
        examples: [
          'Keep one steady, even speed from start to finish with zero jerks or pauses.',
          'Extend a reach or turn as if moving continuously through warm water or honey.'
        ]
      },
      {
        name: 'Sudden',
        cues: [
          'Crisp snap or sharp recoil',
          'Drop instantly into a new level',
          'React like a spark just struck',
          'Hit a clean accent and catch it',
          'Sharp isolation with an instant stop'
        ],
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18 L18 18 L24 4 L30 18 L44 18 L50 5 L56 18 L60 18"/></svg>`,
        examples: [
          'Drop into an instant level change, sharp head turn, or crisp isolation hit.',
          'React as if surprised by a spark, then immediately catch yourself.'
        ]
      },
      {
        name: 'Decelerating',
        cues: [
          'Fast launch melting into calm',
          'Whip quickly, then stretch the finish',
          'Start brisk and dissolve like an exhale',
          'Burst out, then coast into slow stillness',
          'Catch speed early and soften the landing'
        ],
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 4 C14 4, 24 17, 60 19"/></svg>`,
        examples: [
          'Whip quickly into a turn or lunge and let it melt gradually into a slow finish.',
          'Start every phrase briskly and stretch the final 20% like a long exhale.'
        ]
      },
      {
        name: 'Accelerating',
        cues: [
          'Slow gather building to a whip',
          'Start in a whisper, finish in a rush',
          'Wind up gradually until momentum snaps',
          'Creep smoothly into a sudden burst',
          'Build speed layer by layer through the spine'
        ],
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 19 C36 18, 48 14, 60 4"/></svg>`,
        examples: [
          'Begin a spiral or step in whisper-slow motion and build speed into a sharp exit.',
          'Wind up gradually through the ribs or pelvis until momentum snaps free.'
        ]
      },
      {
        name: 'Suspended',
        cues: [
          'Hovering at the crest of breath',
          'Hang weightlessly before gravity catches you',
          'Float at the peak of a rise or swing',
          'Stretch the moment right before the fall',
          'Lift and linger effortlessly at the top'
        ],
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 19 C16 6, 48 6, 60 19"/><circle cx="32" cy="8.5" r="2.5" fill="currentColor" stroke="none"/></svg>`,
        examples: [
          'Rise onto relevé or lift a limb and hang weightlessly at the peak before falling.',
          'Pause briefly at the top of a swing or counterbalance before gravity catches you.'
        ]
      },
      {
        name: 'Pulse / Bounce',
        cues: [
          'Elastic rhythm in knees and ribs',
          'Soft, buoyant spring on every beat',
          'Let gentle rebound carry your weight',
          'Find an organic groove through the spine',
          'Bounce lightly from floor to sternum'
        ],
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 16 Q11 5 18 16 T32 16 T46 16 T60 16"/></svg>`,
        examples: [
          'Keep a soft, buoyant spring through knees, ankles, or ribcage on every beat.',
          'Use rhythmic rebound to carry steps, grooves, and partner weight-sharing.'
        ]
      },
      {
        name: 'Stillness',
        cues: [
          'Active pause, let energy echo',
          'Freeze the shape while breath stays alive',
          'Hold crisp focus and let the room ring',
          'Settle completely before your next impulse',
          'Speak with gaze, breath, and quiet tension'
        ],
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="6" y1="12" x2="24" y2="12" opacity="0.45"/><circle cx="32" cy="12" r="4" fill="currentColor" stroke="none"/><line x1="40" y1="12" x2="58" y2="12" opacity="0.45"/></svg>`,
        examples: [
          'Freeze an expressive shape mid-phrase while staying alive with breath and gaze.',
          'Let a movement settle completely so the contrast makes your next move electric.'
        ]
      },
      {
        name: 'Slow Motion',
        cues: [
          'Stretch one beat across four',
          'Move at 10% speed, wake every muscle',
          'Feel every millimeter of weight transfer',
          'Unfold a big move in ultra-slow detail',
          'Turn a split-second reach into a journey'
        ],
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 16 C22 16, 42 8, 60 8"/></svg>`,
        examples: [
          'Perform an athletic reach, step, or fall at 10% speed so every micro-muscle wakes up.',
          'Feel every millimeter of weight transfer between feet or across a partner contact point.'
        ]
      }
    ],
    wildcards: [
      { text: 'No straight lines', scope: 'solo' },
      { text: 'Floor-bound (one point stays connected)', scope: 'solo' },
      { text: 'Eyes closed', scope: 'solo' },
      { text: 'Mirror image (for partners)', scope: 'partner' },
      { text: 'Travel across the room', scope: 'solo' },
      { text: 'Stay inside a 3-foot square', scope: 'solo' },
      { text: 'Reverse your last move', scope: 'solo' },
      { text: 'Zero arm styling', scope: 'solo' },
      { text: 'Keep one point of contact', scope: 'partner' },
      { text: 'No hands allowed', scope: 'partner' },
      { text: 'Counterbalance / shared weight', scope: 'partner' },
      { text: 'Shadow (1 beat behind)', scope: 'partner' },
      { text: 'Trade initiation every shift', scope: 'partner' },
      { text: 'Stay connected without touching', scope: 'partner' },
      { text: 'Opposite levels (high vs. low)', scope: 'partner' }
    ],
    connections: [
      'Eye Contact Only',
      'One-Hand Frame',
      'Palm-to-Palm',
      'Back-to-Back',
      'Shoulder Connection',
      'Shared Weight / Counterbalance',
      'No Touch (Magnetic)',
      'Shadow (Follow Space)',
      'Forearm / Wrist Contact',
      'Swap Lead / Follow'
    ]
  };

  const ELEMENT_SVGS = {
    Earth: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round">
      <polygon points="16,22 84,22 50,82"/>
      <line x1="28" y1="62" x2="72" y2="62"/>
    </svg>`,
    Water: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round">
      <path d="M12 36 C24 24, 38 24, 50 36 C62 48, 76 48, 88 36"/>
      <path d="M12 58 C24 46, 38 46, 50 58 C62 70, 76 70, 88 58"/>
    </svg>`,
    Fire: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round">
      <polygon points="50,14 86,80 14,80"/>
      <polygon points="50,40 67,72 33,72"/>
    </svg>`,
    Air: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round">
      <polygon points="50,18 84,78 16,78"/>
      <line x1="24" y1="44" x2="76" y2="44"/>
    </svg>`,
    Aether: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4">
      <circle cx="50" cy="50" r="36"/>
      <circle cx="50" cy="50" r="20" stroke-dasharray="7 6"/>
      <circle cx="50" cy="50" r="5" fill="currentColor"/>
    </svg>`
  };

  // Minimalist somatic icons for Body Centers
  const SOMATIC_GLYPH_DEFAULT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="9" opacity="0.45"/></svg>`;
  const BODY_CENTER_SVGS = {
    'Ribs': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 4v16"/><path d="M7 8c2.5-1 7.5-1 10 0"/><path d="M6 12c3-1 9-1 12 0"/><path d="M7.5 16c2.2-.8 6.8-.8 9 0"/></svg>`,
    'Pelvis': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9c0 5 3.5 9 8 9s8-4 8-9"/><line x1="7" y1="9" x2="17" y2="9"/></svg>`,
    'Sternum': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12,4 19,12 12,20 5,12"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>`,
    'Shoulders': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 15c1.5-4 4.5-6 8-6s6.5 2 8 6"/><circle cx="7" cy="11" r="1.5" fill="currentColor"/><circle cx="17" cy="11" r="1.5" fill="currentColor"/></svg>`,
    'Wrists': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 14c3-5 11-5 14 0"/><circle cx="12" cy="11" r="2.2"/></svg>`,
    'Elbows': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="5,7 12,16 19,7"/><circle cx="12" cy="16" r="2" fill="currentColor"/></svg>`,
    'Crown of Head': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="14" r="5"/><path d="M12 4v3M8.5 5.5l1.5 2M15.5 5.5l-1.5 2"/></svg>`,
    'Knees': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="9,4 14,12 9,20"/><circle cx="14" cy="12" r="2" fill="currentColor"/></svg>`,
    'Ankles / Feet': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 4v12"/><path d="M6 18h12"/><circle cx="12" cy="14" r="2"/></svg>`,
    'Shoulder Blades': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7l5 2-2 8z"/><path d="M19 7l-5 2 2 8z"/></svg>`,
    'Lower Back': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 4c-3 4 3 12 0 16"/><circle cx="12" cy="14" r="2" fill="currentColor"/></svg>`,
    'Full Body': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16" opacity="0.55"/></svg>`
  };

  // --------------------------------------------------------------------------
  // 2. URL Params & Persistence
  // --------------------------------------------------------------------------
  const urlParams = new URLSearchParams(window.location.search);
  const urlViewParam = urlParams.get('view'); // 'pure' | 'trio'
  const urlSkipWelcome = urlParams.get('skipWelcome') === '1';
  const urlElementParam = urlParams.get('element');

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  const savedPrefs = loadJson(STORAGE_KEY, {});
  const savedCombosInit = loadJson(SAVED_COMBOS_KEY, []);

  const initialDepth =
    urlViewParam === 'pure' || urlViewParam === 'trio'
      ? urlViewParam
      : (savedPrefs.depth === 'pure' ? 'pure' : 'trio');

  const state = {
    mode: 'single', // 'single' | 'fusion' | 'partner'
    depth: initialDepth, // 'trio' default | optional 'pure' in Studio Drawer
    welcomed: urlSkipWelcome ? true : Boolean(savedPrefs.welcomed),
    welcomeChoice: 'solo-trio',
    timerEnabled: false,
    timerRunning: false,
    durationMode: '30',
    bpm: savedPrefs.bpm || 96,
    audioEnabled: savedPrefs.audioEnabled ?? true,
    soundtrackEnabled: false,
    soundtrackVolume: savedPrefs.soundtrackVolume ?? 0.55,
    wildcardEnabled: false,
    mirrorMode: false,

    prefs: {
      evolveMode: savedPrefs.evolveMode ?? false,
      voiceEnabled: savedPrefs.voiceEnabled ?? false,
      warningEnabled: savedPrefs.warningEnabled ?? true,
      tapStageEnabled: savedPrefs.tapStageEnabled ?? false,
      partnerConnectionEnabled: savedPrefs.partnerConnectionEnabled ?? true,
      wildcardScope: savedPrefs.wildcardScope === 'all' ? 'all' : 'solo'
    },

    excluded: {
      elements: new Set(savedPrefs.excluded?.elements || []),
      bodyCenters: new Set(savedPrefs.excluded?.bodyCenters || []),
      dynamics: new Set(savedPrefs.excluded?.dynamics || []),
      wildcards: new Set(savedPrefs.excluded?.wildcards || []),
      connections: new Set(savedPrefs.excluded?.connections || [])
    },

    current: {
      element: 0,
      elementCueIdx: 0,
      elementUpper: 3,
      elementUpperCueIdx: 0,
      elementLower: 0,
      elementLowerCueIdx: 0,
      bodyCenter: 0,
      dynamic: 0,
      dynamicCueIdx: 0,
      wildcard: 0,
      connection: 2
    },

    locks: {
      element: false,
      elementUpper: false,
      elementLower: false,
      bodyCenter: false,
      dynamic: false,
      wildcard: false,
      connection: false
    },

    bags: {
      elements: [],
      bodyCenters: [],
      dynamics: [],
      wildcards: [],
      connections: [],
      evolveSlots: [],
      cueBags: {},
      lastCueByKey: {},
      lastEvolvedSlot: null
    },

    history: [],
    savedCombos: Array.isArray(savedCombosInit) ? savedCombosInit : [],

    arc: {
      active: false,
      elementIndex: 0,
      subStep: 0
    },

    timer: {
      totalMs: 30000,
      remainingMs: 30000,
      nextShiftAt: null,
      intervalId: null,
      rafId: null,
      warningFired: false
    },

    tapTimestamps: [],
    activeCanvasSlot: 'A',
    lastArtUrl: ''
  };

  function savePrefs() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          depth: state.depth,
          welcomed: state.welcomed,
          audioEnabled: state.audioEnabled,
          soundtrackVolume: state.soundtrackVolume,
          bpm: state.bpm,
          ...state.prefs,
          excluded: {
            elements: Array.from(state.excluded.elements),
            bodyCenters: Array.from(state.excluded.bodyCenters),
            dynamics: Array.from(state.excluded.dynamics),
            wildcards: Array.from(state.excluded.wildcards),
            connections: Array.from(state.excluded.connections)
          }
        })
      );
    } catch {
      // Safe inside restricted iframes / private browsing
    }
  }

  function saveFavoriteCombos() {
    try {
      localStorage.setItem(SAVED_COMBOS_KEY, JSON.stringify(state.savedCombos));
    } catch {
      // Ignore storage errors
    }
  }

  // --------------------------------------------------------------------------
  // 3. DOM References
  // --------------------------------------------------------------------------
  const dom = {
    appShell: document.getElementById('appShell'),
    stage: document.getElementById('stage'),

    // Living Canvas
    canvasSingle: document.getElementById('canvasSingle'),
    canvasArtA: document.getElementById('canvasArtA'),
    canvasArtB: document.getElementById('canvasArtB'),
    canvasSplit: document.getElementById('canvasSplit'),
    canvasSplitUpper: document.getElementById('canvasSplitUpper'),
    canvasSplitLower: document.getElementById('canvasSplitLower'),
    particleCanvas: document.getElementById('particleCanvas'),

    // Top Rail & Popovers
    brandHomeBtn: document.getElementById('brandHomeBtn'),
    modeMenuBtn: document.getElementById('modeMenuBtn'),
    modePillLabel: document.getElementById('modePillLabel'),
    modePopover: document.getElementById('modePopover'),
    modeSingleBtn: document.getElementById('modeSingleBtn'),
    modeArcBtn: document.getElementById('modeArcBtn'),
    modeFusionBtn: document.getElementById('modeFusionBtn'),
    modePartnerBtn: document.getElementById('modePartnerBtn'),
    depthBtns: Array.from(document.querySelectorAll('[data-depth-select]')),

    timerPopoverBtn: document.getElementById('timerPopoverBtn'),
    railTimerReadout: document.getElementById('railTimerReadout'),
    timerPopover: document.getElementById('timerPopover'),
    timerToggleBtn: document.getElementById('timerToggleBtn'),
    timerStateText: document.getElementById('timerStateText'),
    durationBtns: Array.from(document.querySelectorAll('.dur-btn')),
    tapBpmRow: document.getElementById('tapBpmRow'),
    tapBpmBtn: document.getElementById('tapBpmBtn'),
    bpmValueLabel: document.getElementById('bpmValueLabel'),
    timerControlsRow: document.getElementById('timerControlsRow'),
    timerRingFill: document.getElementById('timerRingFill'),
    timerCountdown: document.getElementById('timerCountdown'),
    playPauseBtn: document.getElementById('playPauseBtn'),
    playPauseLabel: document.getElementById('playPauseLabel'),
    stageTimerTrack: document.getElementById('stageTimerTrack'),
    timerProgressBar: document.getElementById('timerProgressBar'),

    arcStatusPill: document.getElementById('arcStatusPill'),
    arcDots: document.getElementById('arcDots'),
    arcStepLabel: document.getElementById('arcStepLabel'),
    arcStopBtn: document.getElementById('arcStopBtn'),

    audioPopoverBtn: document.getElementById('audioPopoverBtn'),
    audioActiveDot: document.getElementById('audioActiveDot'),
    audioPopover: document.getElementById('audioPopover'),
    soundtrackToggleBtn: document.getElementById('soundtrackToggleBtn'),
    soundtrackStateText: document.getElementById('soundtrackStateText'),
    soundtrackVolRow: document.getElementById('soundtrackVolRow'),
    soundtrackVolumeSlider: document.getElementById('soundtrackVolumeSlider'),
    soundtrackVolumeValue: document.getElementById('soundtrackVolumeValue'),
    audioToggleBtn: document.getElementById('audioToggleBtn'),
    audioStateLabel: document.getElementById('audioStateLabel'),
    voiceToggleBtn: document.getElementById('voiceToggleBtn'),
    voiceStateText: document.getElementById('voiceStateText'),

    // Studio Drawer
    studioDrawerBtn: document.getElementById('studioDrawerBtn'),
    drawerCountBadge: document.getElementById('drawerCountBadge'),
    studioDrawerBackdrop: document.getElementById('studioDrawerBackdrop'),
    studioDrawer: document.getElementById('studioDrawer'),
    closeDrawerBtn: document.getElementById('closeDrawerBtn'),
    drawerTabs: Array.from(document.querySelectorAll('[data-drawer-tab]')),
    drawerPanels: Array.from(document.querySelectorAll('[data-tab-panel]')),

    wildcardToggleBtn: document.getElementById('wildcardToggleBtn'),
    wildcardStateText: document.getElementById('wildcardStateText'),
    evolveToggleBtn: document.getElementById('evolveToggleBtn'),
    evolveStateText: document.getElementById('evolveStateText'),
    connectionLensToggleBtn: document.getElementById('connectionLensToggleBtn'),
    connectionStateText: document.getElementById('connectionStateText'),
    wildcardScopeBtn: document.getElementById('wildcardScopeBtn'),
    wildcardScopeLabel: document.getElementById('wildcardScopeLabel'),
    warningToggleBtn: document.getElementById('warningToggleBtn'),
    warningStateText: document.getElementById('warningStateText'),
    tapStageToggleBtn: document.getElementById('tapStageToggleBtn'),
    tapStageStateText: document.getElementById('tapStageStateText'),
    mirrorToggleBtn: document.getElementById('mirrorToggleBtn'),
    exportCardBtn: document.getElementById('exportCardBtn'),
    resetBtn: document.getElementById('resetBtn'),

    savedCountBadge: document.getElementById('savedCountBadge'),
    excludedCountBadge: document.getElementById('excludedCountBadge'),
    elementsGallery: document.getElementById('elementsGallery'),
    dynamicsGallery: document.getElementById('dynamicsGallery'),
    savedCombosList: document.getElementById('savedCombosList'),
    filterSections: document.getElementById('filterSections'),
    filterNoFloorBtn: document.getElementById('filterNoFloorBtn'),
    filterEnableAllBtn: document.getElementById('filterEnableAllBtn'),

    // Mirror Mode HUD
    mirrorHud: document.getElementById('mirrorHud'),
    mirrorTimerPill: document.getElementById('mirrorTimerPill'),
    mirrorArcLabel: document.getElementById('mirrorArcLabel'),
    mirrorTimerCountdown: document.getElementById('mirrorTimerCountdown'),
    mirrorTimerState: document.getElementById('mirrorTimerState'),
    exitMirrorBtn: document.getElementById('exitMirrorBtn'),

    // Stage Cards & Hero
    singleHero: document.getElementById('singleHero'),
    singleElementSlot: document.getElementById('singleElementSlot'),
    singleCrest: document.getElementById('singleCrest'),
    singleFeelBtn: document.getElementById('singleFeelBtn'),
    singleElementName: document.getElementById('singleElementName'),
    singleElementCue: document.getElementById('singleElementCue'),
    singleElementImagery: document.getElementById('singleElementImagery'),
    pureToTrioBtn: document.getElementById('pureToTrioBtn'),

    bodyCenterCard: document.getElementById('bodyCenterCard'),
    bodyCenterGlyph: document.getElementById('bodyCenterGlyph'),
    bodyCenterValue: document.getElementById('bodyCenterValue'),
    bodyCenterCue: document.getElementById('bodyCenterCue'),

    dynamicCard: document.getElementById('dynamicCard'),
    dynamicFeelBtn: document.getElementById('dynamicFeelBtn'),
    dynamicValue: document.getElementById('dynamicValue'),
    dynamicCurveLive: document.getElementById('dynamicCurveLive'),
    dynamicCue: document.getElementById('dynamicCue'),

    fusionSplit: document.getElementById('fusionSplit'),
    upperElementSlot: document.getElementById('upperElementSlot'),
    upperCrest: document.getElementById('upperCrest'),
    upperSlotKicker: document.getElementById('upperSlotKicker'),
    upperLockBtn: document.getElementById('upperLockBtn'),
    upperElementName: document.getElementById('upperElementName'),
    upperElementCue: document.getElementById('upperElementCue'),
    upperElementImagery: document.getElementById('upperElementImagery'),

    lowerElementSlot: document.getElementById('lowerElementSlot'),
    lowerCrest: document.getElementById('lowerCrest'),
    lowerSlotKicker: document.getElementById('lowerSlotKicker'),
    lowerLockBtn: document.getElementById('lowerLockBtn'),
    lowerElementName: document.getElementById('lowerElementName'),
    lowerElementCue: document.getElementById('lowerElementCue'),
    lowerElementImagery: document.getElementById('lowerElementImagery'),

    connectionBridge: document.getElementById('connectionBridge'),
    connectionValue: document.getElementById('connectionValue'),
    dualBodyValue: document.getElementById('dualBodyValue'),
    dualDynValue: document.getElementById('dualDynValue'),
    dualDynCurve: document.getElementById('dualDynCurve'),

    wildcardCard: document.getElementById('wildcardCard'),
    wildcardValue: document.getElementById('wildcardValue'),

    lockBtns: Array.from(document.querySelectorAll('.lock-btn')),

    // Action Dock
    undoBtn: document.getElementById('undoBtn'),
    drawBtn: document.getElementById('drawBtn'),
    drawBtnLabel: document.getElementById('drawBtnLabel'),
    evolveBadge: document.getElementById('evolveBadge'),
    saveComboBtn: document.getElementById('saveComboBtn'),

    // Feel-It Peek Modal
    feelPeekBackdrop: document.getElementById('feelPeekBackdrop'),
    feelPeekEyebrow: document.getElementById('feelPeekEyebrow'),
    feelPeekTitle: document.getElementById('feelPeekTitle'),
    feelPeekSensory: document.getElementById('feelPeekSensory'),
    feelPeekExamples: document.getElementById('feelPeekExamples'),
    feelPeekCloseBtn: document.getElementById('feelPeekCloseBtn'),
    feelOpenAtlasBtn: document.getElementById('feelOpenAtlasBtn'),

    // Welcome & Complete Overlays
    welcomeOverlay: document.getElementById('welcomeOverlay'),
    welcomePathCards: Array.from(document.querySelectorAll('[data-welcome-path]')),
    welcomeEnterBtn: document.getElementById('welcomeEnterBtn'),
    welcomeFusionQuickBtn: document.getElementById('welcomeFusionQuickBtn'),
    welcomeEvolveQuickBtn: document.getElementById('welcomeEvolveQuickBtn'),
    welcomeAmbienceCheck: document.getElementById('welcomeAmbienceCheck'),

    completeOverlay: document.getElementById('completeOverlay'),
    completeTitle: document.getElementById('completeTitle'),
    completeSummary: document.getElementById('completeSummary'),
    completeExportBtn: document.getElementById('completeExportBtn'),
    completeAgainBtn: document.getElementById('completeAgainBtn'),
    completeFusionBtn: document.getElementById('completeFusionBtn')
  };

  const RING_CIRCUMFERENCE = 2 * Math.PI * 16;

  // --------------------------------------------------------------------------
  // 4. Atmospheric Particle Canvas (Subtle Element Motes)
  // --------------------------------------------------------------------------
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const particles = {
    ctx: null,
    rafId: null,
    items: [],
    width: 0,
    height: 0,
    running: false
  };

  function initParticles() {
    if (prefersReducedMotion || !dom.particleCanvas) return;
    particles.ctx = dom.particleCanvas.getContext('2d');
    if (!particles.ctx) return;
    resizeParticles();
    particles.items = Array.from({ length: 24 }, () => spawnParticle(true));
    startParticles();
  }

  function resizeParticles() {
    if (!dom.particleCanvas || !particles.ctx) return;
    const rect = dom.appShell.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    particles.width = Math.max(300, rect.width);
    particles.height = Math.max(300, rect.height);
    dom.particleCanvas.width = Math.round(particles.width * dpr);
    dom.particleCanvas.height = Math.round(particles.height * dpr);
    particles.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnParticle(randomY = false) {
    return {
      x: Math.random() * particles.width,
      y: randomY ? Math.random() * particles.height : particles.height + 10,
      r: 0.9 + Math.random() * 2.1,
      alpha: 0.12 + Math.random() * 0.34,
      speed: 0.16 + Math.random() * 0.42,
      drift: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2
    };
  }

  function stepParticles() {
    if (!particles.running || !particles.ctx) return;
    const ctx = particles.ctx;
    ctx.clearRect(0, 0, particles.width, particles.height);

    const [elName] = getActiveElementNames();
    const elObj = PROMPT_DB.elements.find((e) => e.name === elName) || PROMPT_DB.elements[0];
    const rgb = hexToRgbString(elObj.color);

    for (let i = 0; i < particles.items.length; i++) {
      const p = particles.items[i];
      p.phase += 0.015;

      if (elName === 'Fire') {
        p.y -= p.speed * 1.45;
        p.x += Math.sin(p.phase * 1.4) * 0.45;
      } else if (elName === 'Earth') {
        p.y += p.speed * 0.32;
        p.x += p.drift * 0.4;
      } else if (elName === 'Water') {
        p.x += p.speed * 0.65;
        p.y += Math.sin(p.phase) * 0.35;
      } else if (elName === 'Air') {
        p.x += p.speed * 0.95;
        p.y -= p.speed * 0.42;
      } else {
        // Aether gentle celestial float
        p.y -= Math.cos(p.phase) * 0.22;
        p.x += Math.sin(p.phase * 0.7) * 0.22;
      }

      if (p.y < -12) p.y = particles.height + 10;
      if (p.y > particles.height + 12) p.y = -10;
      if (p.x < -12) p.x = particles.width + 10;
      if (p.x > particles.width + 12) p.x = -10;

      const pulse = p.alpha * (0.72 + 0.28 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${pulse.toFixed(3)})`;
      ctx.fill();
    }

    particles.rafId = requestAnimationFrame(stepParticles);
  }

  function startParticles() {
    if (prefersReducedMotion || !particles.ctx || particles.running) return;
    particles.running = true;
    particles.rafId = requestAnimationFrame(stepParticles);
  }

  function stopParticles() {
    particles.running = false;
    if (particles.rafId !== null) {
      cancelAnimationFrame(particles.rafId);
      particles.rafId = null;
    }
  }

  window.addEventListener('resize', resizeParticles);

  // --------------------------------------------------------------------------
  // 5. Shuffle & Deal Deck Bags
  // --------------------------------------------------------------------------
  function hexToRgbString(hex) {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `${r}, ${g}, ${b}`;
  }

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getEligibleIndices(category, { preferPartnerOnly = false } = {}) {
    const excludedSet = state.excluded[category];
    const indices = [];

    if (category === 'elements') {
      PROMPT_DB.elements.forEach((el, idx) => {
        if (!excludedSet.has(el.name)) indices.push(idx);
      });
    } else if (category === 'dynamics') {
      PROMPT_DB.dynamics.forEach((dyn, idx) => {
        if (!excludedSet.has(dyn.name)) indices.push(idx);
      });
    } else if (category === 'wildcards') {
      const includePartner = state.mode === 'partner' || state.prefs.wildcardScope === 'all';
      PROMPT_DB.wildcards.forEach((wc, idx) => {
        if (excludedSet.has(wc.text)) return;
        if (preferPartnerOnly) {
          if (wc.scope === 'partner') indices.push(idx);
        } else if (includePartner || wc.scope === 'solo') {
          indices.push(idx);
        }
      });

      if (indices.length === 0 && preferPartnerOnly) {
        PROMPT_DB.wildcards.forEach((wc, idx) => {
          if (!excludedSet.has(wc.text) && wc.scope === 'solo') indices.push(idx);
        });
      }
      if (indices.length === 0) {
        PROMPT_DB.wildcards.forEach((wc, idx) => {
          if (includePartner || wc.scope === 'solo') indices.push(idx);
        });
      }
    } else {
      PROMPT_DB[category].forEach((label, idx) => {
        if (!excludedSet.has(label)) indices.push(idx);
      });
    }

    if (indices.length === 0) {
      return PROMPT_DB[category].map((_, idx) => idx);
    }
    return indices;
  }

  function dealFromBag(category, avoidIndices = [], options = {}) {
    const eligible = getEligibleIndices(category, options);
    const forbidSet = new Set(
      (options.forbidIndices || []).filter((i) => i !== null && i !== undefined)
    );
    const allowed = eligible.filter((idx) => !forbidSet.has(idx));
    const pool = allowed.length > 0 ? allowed : eligible;
    const poolSet = new Set(pool);
    const avoidSet = new Set(avoidIndices.filter((i) => i !== null && i !== undefined));

    let bag = state.bags[category].filter((idx) => poolSet.has(idx));
    let pickPos = bag.findIndex((idx) => !avoidSet.has(idx));

    if (pickPos === -1) {
      bag = shuffleArray(pool);
      if (bag.length > 1 && avoidSet.has(bag[0])) {
        const swapPos = bag.findIndex((idx) => !avoidSet.has(idx));
        if (swapPos > 0) [bag[0], bag[swapPos]] = [bag[swapPos], bag[0]];
      }
      pickPos = bag.findIndex((idx) => !avoidSet.has(idx));
      if (pickPos === -1) pickPos = 0;
    }

    const [chosen] = bag.splice(pickPos, 1);
    state.bags[category] = bag;
    return chosen;
  }

  function dealCueIndex(bagKey, poolLength, avoidIdx = null) {
    if (poolLength <= 1) return 0;
    const effectiveAvoid =
      avoidIdx !== null && avoidIdx !== undefined
        ? avoidIdx
        : (state.bags.lastCueByKey[bagKey] ?? null);
    let bag = state.bags.cueBags[bagKey] || [];
    let pickPos = bag.findIndex((i) => i !== effectiveAvoid);
    if (pickPos === -1) {
      bag = shuffleArray(Array.from({ length: poolLength }, (_, i) => i));
      if (bag.length > 1 && bag[0] === effectiveAvoid) {
        [bag[0], bag[1]] = [bag[1], bag[0]];
      }
      pickPos = 0;
    }
    const [chosen] = bag.splice(pickPos, 1);
    state.bags.cueBags[bagKey] = bag;
    state.bags.lastCueByKey[bagKey] = chosen;
    return chosen;
  }

  function nextElementCueIdx(elIndex, avoidIdx = null) {
    return dealCueIndex(`el:${elIndex}`, PROMPT_DB.elements[elIndex].imagery.length, avoidIdx);
  }

  function nextDynamicCueIdx(dynIndex, avoidIdx = null) {
    return dealCueIndex(`dyn:${dynIndex}`, PROMPT_DB.dynamics[dynIndex].cues.length, avoidIdx);
  }

  function clearAllBags() {
    state.bags.elements = [];
    state.bags.bodyCenters = [];
    state.bags.dynamics = [];
    state.bags.wildcards = [];
    state.bags.connections = [];
    state.bags.evolveSlots = [];
    state.bags.cueBags = {};
  }

  // --------------------------------------------------------------------------
  // 6. Web Speech API — Voice Callouts
  // --------------------------------------------------------------------------
  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  let voiceDelayTimer = null;
  let speechSpeakTimer = null;
  let speechPrimed = false;

  function cancelSpeech() {
    clearTimeout(voiceDelayTimer);
    clearTimeout(speechSpeakTimer);
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  function primeSpeech() {
    if (!speechSupported || speechPrimed || !state.prefs.voiceEnabled) return;
    speechPrimed = true;
    try {
      const u = new SpeechSynthesisUtterance('');
      u.volume = 0;
      window.speechSynthesis.speak(u);
    } catch {
      // Ignore
    }
  }

  function speakText(text, delayMs = 0, { force = false } = {}) {
    if (!speechSupported || !text) return;
    if (!force && !state.prefs.voiceEnabled) return;
    clearTimeout(voiceDelayTimer);
    clearTimeout(speechSpeakTimer);

    const run = () => {
      if (!force && !state.prefs.voiceEnabled) return;
      try {
        const wasBusy = window.speechSynthesis.speaking || window.speechSynthesis.pending;
        window.speechSynthesis.cancel();
        const doSpeak = () => {
          if (!force && !state.prefs.voiceEnabled) return;
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.rate = 0.95;
          utterance.pitch = 1.0;
          utterance.volume = 0.95;
          window.speechSynthesis.speak(utterance);
        };
        if (wasBusy) {
          speechSpeakTimer = setTimeout(doSpeak, 40);
        } else {
          doSpeak();
        }
      } catch {
        // Ignore
      }
    };

    if (delayMs > 0) {
      voiceDelayTimer = setTimeout(run, delayMs);
    } else {
      run();
    }
  }

  function buildChangedSpeechPhrase(mutatedKeys) {
    const mutated = new Set(mutatedKeys);
    const parts = [];

    if (state.mode === 'single') {
      if (mutated.has('element')) {
        parts.push(PROMPT_DB.elements[state.current.element].name);
      }
    } else {
      const firstLabel = state.mode === 'partner' ? 'Partner A' : 'Upper';
      const secondLabel = state.mode === 'partner' ? 'Partner B' : 'Lower';
      if (mutated.has('elementUpper')) {
        parts.push(`${firstLabel}: ${PROMPT_DB.elements[state.current.elementUpper].name}`);
      }
      if (mutated.has('elementLower')) {
        parts.push(`${secondLabel}: ${PROMPT_DB.elements[state.current.elementLower].name}`);
      }
    }

    if (isConnectionVisible() && mutated.has('connection')) {
      parts.push(`Connection: ${PROMPT_DB.connections[state.current.connection].replace(' / ', ' or ')}`);
    }

    if (state.depth === 'trio') {
      if (mutated.has('bodyCenter')) {
        parts.push(PROMPT_DB.bodyCenters[state.current.bodyCenter].replace(' / ', ' and '));
      }
      if (mutated.has('dynamic')) {
        parts.push(PROMPT_DB.dynamics[state.current.dynamic].name.replace(' / ', ' and '));
      }
    }

    if (state.wildcardEnabled && mutated.has('wildcard')) {
      parts.push(`Wildcard: ${PROMPT_DB.wildcards[state.current.wildcard].text}`);
    }

    return parts.join('. ');
  }

  function announceChangedPrompts(mutatedKeys, { afterChime = false } = {}) {
    if (!state.prefs.voiceEnabled || !speechSupported) return;
    const phrase = buildChangedSpeechPhrase(mutatedKeys);
    if (!phrase) return;
    const delay = afterChime && state.audioEnabled ? 280 : 0;
    speakText(phrase, delay);
  }

  // --------------------------------------------------------------------------
  // 7. Screen Wake Lock & Tab Visibility
  // --------------------------------------------------------------------------
  let wakeLockSentinel = null;
  let wakeLockBlocked = false;

  async function syncWakeLock() {
    if (!('wakeLock' in navigator) || wakeLockBlocked) return;
    try {
      const policy = document.permissionsPolicy || document.featurePolicy;
      if (policy && typeof policy.allowsFeature === 'function' && !policy.allowsFeature('screen-wake-lock')) {
        wakeLockBlocked = true;
        return;
      }
    } catch (_) {}
    const shouldStayAwake =
      document.visibilityState === 'visible' &&
      ((state.timerEnabled && state.timerRunning) || state.mirrorMode || state.soundtrackEnabled);

    try {
      if (shouldStayAwake) {
        if (!wakeLockSentinel) {
          wakeLockSentinel = await navigator.wakeLock.request('screen');
          wakeLockSentinel.addEventListener('release', () => {
            wakeLockSentinel = null;
          });
        }
      } else if (wakeLockSentinel) {
        await wakeLockSentinel.release();
        wakeLockSentinel = null;
      }
    } catch (err) {
      if (err && (err.name === 'NotAllowedError' || err.name === 'SecurityError')) {
        wakeLockBlocked = true;
      }
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      syncWakeLock();
      startParticles();
    } else {
      stopParticles();
    }
  });

  // --------------------------------------------------------------------------
  // 8. Living Canvas & Stage Rendering
  // --------------------------------------------------------------------------
  function isConnectionVisible() {
    return state.mode === 'partner' && state.prefs.partnerConnectionEnabled;
  }

  function getActiveElementNames() {
    if (state.mode === 'single') {
      return [PROMPT_DB.elements[state.current.element].name, null];
    }
    return [
      PROMPT_DB.elements[state.current.elementUpper].name,
      PROMPT_DB.elements[state.current.elementLower].name
    ];
  }

  function syncAudioActiveElements() {
    if (!AudioEngine) return;
    const [primary, secondary] = getActiveElementNames();
    AudioEngine.setActiveElements(primary, secondary);
  }

  function updateCanvasBackdrop() {
    if (state.mode === 'single') {
      dom.canvasSingle.hidden = false;
      dom.canvasSplit.hidden = true;

      const el = PROMPT_DB.elements[state.current.element];
      const nextUrl = el.art;
      if (nextUrl !== state.lastArtUrl) {
        state.lastArtUrl = nextUrl;
        const incoming = state.activeCanvasSlot === 'A' ? dom.canvasArtB : dom.canvasArtA;
        const outgoing = state.activeCanvasSlot === 'A' ? dom.canvasArtA : dom.canvasArtB;
        incoming.style.backgroundImage = `url('${nextUrl}')`;
        incoming.classList.add('is-visible');
        outgoing.classList.remove('is-visible');
        state.activeCanvasSlot = state.activeCanvasSlot === 'A' ? 'B' : 'A';
      }
    } else {
      dom.canvasSingle.hidden = true;
      dom.canvasSplit.hidden = false;
      const upperEl = PROMPT_DB.elements[state.current.elementUpper];
      const lowerEl = PROMPT_DB.elements[state.current.elementLower];
      dom.canvasSplitUpper.style.backgroundImage = `url('${upperEl.art}')`;
      dom.canvasSplitLower.style.backgroundImage = `url('${lowerEl.art}')`;
    }
  }

  function updateGlobalThemeColors() {
    const primaryEl =
      state.mode === 'single'
        ? PROMPT_DB.elements[state.current.element]
        : PROMPT_DB.elements[state.current.elementUpper];
    const secondaryEl =
      state.mode === 'single'
        ? PROMPT_DB.elements[state.current.element]
        : PROMPT_DB.elements[state.current.elementLower];

    const root = document.documentElement;
    root.style.setProperty('--active-accent', primaryEl.color);
    root.style.setProperty('--active-accent-rgb', hexToRgbString(primaryEl.color));
    root.style.setProperty('--secondary-accent', secondaryEl.color);
    root.style.setProperty('--secondary-accent-rgb', hexToRgbString(secondaryEl.color));
  }

  function triggerMutationPulse(element) {
    if (!element) return;
    element.classList.remove('is-mutating');
    void element.offsetWidth;
    element.classList.add('is-mutating');
  }

  function triggerLockedNudge(element) {
    if (!element) return;
    element.classList.remove('is-nudged');
    void element.offsetWidth;
    element.classList.add('is-nudged');
  }

  function applyDualSlot(slotEl, crestEl, nameEl, cueEl, imageryEl, elIndex, cueIdx) {
    const el = PROMPT_DB.elements[elIndex];
    slotEl.style.setProperty('--slot-color', el.color);
    slotEl.style.setProperty('--slot-rgb', hexToRgbString(el.color));
    crestEl.innerHTML = ELEMENT_SVGS[el.name] || '';
    nameEl.textContent = el.name;
    cueEl.textContent = el.cue;
    imageryEl.textContent = el.imagery[cueIdx % el.imagery.length];
  }

  function renderCards(mutatedKeys = []) {
    const mutated = new Set(mutatedKeys);

    if (state.mode === 'single') {
      dom.singleHero.hidden = false;
      dom.fusionSplit.hidden = true;

      const el = PROMPT_DB.elements[state.current.element];
      dom.singleElementSlot.style.setProperty('--slot-color', el.color);
      dom.singleElementSlot.style.setProperty('--slot-rgb', hexToRgbString(el.color));
      dom.singleCrest.innerHTML = ELEMENT_SVGS[el.name] || '';
      dom.singleElementName.textContent = el.name;
      dom.singleElementCue.textContent = el.cue;
      dom.singleElementImagery.textContent = el.imagery[state.current.elementCueIdx % el.imagery.length];

      if (mutated.has('element')) {
        triggerMutationPulse(dom.singleElementSlot);
      }
    } else {
      dom.singleHero.hidden = true;
      dom.fusionSplit.hidden = false;
      dom.connectionBridge.hidden = !isConnectionVisible();

      const isPartner = state.mode === 'partner';
      const firstKicker = isPartner ? 'Partner A' : 'Upper Body';
      const secondKicker = isPartner ? 'Partner B' : 'Lower Body';

      dom.upperSlotKicker.textContent = firstKicker;
      dom.upperLockBtn.setAttribute('aria-label', `Lock ${firstKicker} Element`);
      dom.lowerSlotKicker.textContent = secondKicker;
      dom.lowerLockBtn.setAttribute('aria-label', `Lock ${secondKicker} Element`);

      applyDualSlot(
        dom.upperElementSlot,
        dom.upperCrest,
        dom.upperElementName,
        dom.upperElementCue,
        dom.upperElementImagery,
        state.current.elementUpper,
        state.current.elementUpperCueIdx
      );
      applyDualSlot(
        dom.lowerElementSlot,
        dom.lowerCrest,
        dom.lowerElementName,
        dom.lowerElementCue,
        dom.lowerElementImagery,
        state.current.elementLower,
        state.current.elementLowerCueIdx
      );

      if (mutated.has('elementUpper')) triggerMutationPulse(dom.upperElementSlot);
      if (mutated.has('elementLower')) triggerMutationPulse(dom.lowerElementSlot);

      dom.connectionValue.textContent = PROMPT_DB.connections[state.current.connection];
      if (isConnectionVisible() && mutated.has('connection')) {
        triggerMutationPulse(dom.connectionBridge);
      }
    }

    // Body Center & Dynamic (Single Tray + Dual Mirror Chips)
    const activeCenter = PROMPT_DB.bodyCenters[state.current.bodyCenter];
    dom.bodyCenterValue.textContent = activeCenter;
    dom.bodyCenterCue.textContent = PROMPT_DB.bodyCenterCues[activeCenter] || '';
    dom.bodyCenterGlyph.innerHTML = BODY_CENTER_SVGS[activeCenter] || SOMATIC_GLYPH_DEFAULT;
    dom.dualBodyValue.textContent = activeCenter;
    if (mutated.has('bodyCenter')) triggerMutationPulse(dom.bodyCenterCard);

    const activeDyn = PROMPT_DB.dynamics[state.current.dynamic];
    dom.dynamicValue.textContent = activeDyn.name;
    dom.dynamicCue.textContent = activeDyn.cues[state.current.dynamicCueIdx % activeDyn.cues.length];
    dom.dynamicCurveLive.innerHTML = activeDyn.curveSvg;
    dom.dualDynValue.textContent = activeDyn.name;
    dom.dualDynCurve.innerHTML = activeDyn.curveSvg;
    if (mutated.has('dynamic')) triggerMutationPulse(dom.dynamicCard);

    // Wildcard Ribbon
    dom.wildcardCard.hidden = !state.wildcardEnabled;
    dom.wildcardValue.textContent = PROMPT_DB.wildcards[state.current.wildcard].text;
    if (state.wildcardEnabled && mutated.has('wildcard')) {
      triggerMutationPulse(dom.wildcardCard);
    }

    updateGlobalThemeColors();
    updateCanvasBackdrop();
    syncAudioActiveElements();
    renderLockStates();
    renderHistoryAndStarUI();
  }

  function renderLockStates() {
    const slotMap = {
      element: dom.singleElementSlot,
      elementUpper: dom.upperElementSlot,
      elementLower: dom.lowerElementSlot,
      connection: dom.connectionBridge,
      bodyCenter: dom.bodyCenterCard,
      dynamic: dom.dynamicCard,
      wildcard: dom.wildcardCard
    };

    dom.lockBtns.forEach((btn) => {
      const key = btn.dataset.lockTarget;
      const locked = Boolean(state.locks[key]);
      btn.setAttribute('aria-pressed', String(locked));
      const container = slotMap[key];
      if (container) container.classList.toggle('is-locked', locked);
    });
  }

  // --------------------------------------------------------------------------
  // 9. Popovers, Slide-Over Drawer & Contextual Feel-It Peek
  // --------------------------------------------------------------------------
  function closeAllPopovers() {
    [
      { btn: dom.modeMenuBtn, pop: dom.modePopover },
      { btn: dom.timerPopoverBtn, pop: dom.timerPopover },
      { btn: dom.audioPopoverBtn, pop: dom.audioPopover }
    ].forEach(({ btn, pop }) => {
      if (pop) pop.hidden = true;
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  function togglePopover(btn, pop) {
    const wasHidden = pop.hidden;
    closeAllPopovers();
    if (wasHidden) {
      pop.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
    }
  }

  function openStudioDrawer(tabName = 'controls') {
    closeAllPopovers();
    closeFeelPeek();
    dom.studioDrawerBackdrop.hidden = false;
    dom.studioDrawer.hidden = false;
    dom.studioDrawerBtn.setAttribute('aria-expanded', 'true');
    switchDrawerTab(tabName);
  }

  function closeStudioDrawer() {
    dom.studioDrawerBackdrop.hidden = true;
    dom.studioDrawer.hidden = true;
    dom.studioDrawerBtn.setAttribute('aria-expanded', 'false');
  }

  function switchDrawerTab(tabName) {
    dom.drawerTabs.forEach((tab) => {
      const active = tab.dataset.drawerTab === tabName;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    dom.drawerPanels.forEach((panel) => {
      panel.hidden = panel.dataset.tabPanel !== tabName;
    });
  }

  function openFeelPeek(kind) {
    closeAllPopovers();
    if (kind === 'element') {
      const el = PROMPT_DB.elements[state.current.element];
      dom.feelPeekEyebrow.textContent = `Embodying ${el.name}`;
      dom.feelPeekTitle.textContent = el.name;
      dom.feelPeekSensory.textContent = el.sensory;
      dom.feelPeekExamples.innerHTML = '';
      el.examples.forEach((ex) => {
        const li = document.createElement('li');
        li.textContent = ex;
        dom.feelPeekExamples.appendChild(li);
      });
    } else if (kind === 'dynamic') {
      const dyn = PROMPT_DB.dynamics[state.current.dynamic];
      dom.feelPeekEyebrow.textContent = 'Dynamic · Time Quality';
      dom.feelPeekTitle.textContent = dyn.name;
      dom.feelPeekSensory.textContent = dyn.cues[state.current.dynamicCueIdx % dyn.cues.length];
      dom.feelPeekExamples.innerHTML = '';
      dyn.examples.forEach((ex) => {
        const li = document.createElement('li');
        li.textContent = ex;
        dom.feelPeekExamples.appendChild(li);
      });
    }
    dom.feelPeekBackdrop.hidden = false;
  }

  function closeFeelPeek() {
    dom.feelPeekBackdrop.hidden = true;
  }

  // --------------------------------------------------------------------------
  // 10. Undo History & Saved Combos
  // --------------------------------------------------------------------------
  function getCurrentComboSignature() {
    const elPart =
      state.mode === 'single'
        ? `S:${state.current.element}`
        : `${state.mode === 'partner' ? 'P' : 'F'}:${state.current.elementUpper}-${state.current.elementLower}`;
    const connPart = isConnectionVisible() ? `|C:${state.current.connection}` : '';
    const wcPart = state.wildcardEnabled ? `|W:${state.current.wildcard}` : '';
    const trioPart = state.depth === 'trio' ? `|B:${state.current.bodyCenter}|D:${state.current.dynamic}` : '|PURE';
    return `${elPart}${trioPart}${connPart}${wcPart}`;
  }

  function pushHistorySnapshot() {
    state.history.push({
      mode: state.mode,
      depth: state.depth,
      wildcardEnabled: state.wildcardEnabled,
      current: { ...state.current }
    });
    if (state.history.length > 15) state.history.shift();
  }

  function undoDraw() {
    if (state.history.length === 0) return;
    cancelSpeech();
    const prev = state.history.pop();
    state.current = { ...prev.current };

    if (prev.mode !== state.mode) {
      if (state.arc.active && prev.mode !== 'single') {
        state.arc.active = false;
        renderArcStatus();
      }
      state.mode = prev.mode;
      dom.appShell.dataset.mode = prev.mode;
    }
    if (prev.depth && prev.depth !== state.depth) {
      state.depth = prev.depth;
      dom.appShell.dataset.depth = prev.depth;
    }
    if (prev.wildcardEnabled !== state.wildcardEnabled) {
      state.wildcardEnabled = prev.wildcardEnabled;
      dom.appShell.dataset.wildcard = state.wildcardEnabled ? 'on' : 'off';
    }

    syncAllControlsUI();

    const keys =
      state.mode === 'single'
        ? ['element', 'bodyCenter', 'dynamic']
        : ['elementUpper', 'elementLower', 'bodyCenter', 'dynamic'];
    if (isConnectionVisible()) keys.push('connection');
    if (state.wildcardEnabled) keys.push('wildcard');

    renderCards(keys);
    if (state.timerEnabled && !state.arc.active) resetTimerInterval();
  }

  function toggleSaveCurrentCombo() {
    const sig = getCurrentComboSignature();
    const existingIdx = state.savedCombos.findIndex((c) => c.sig === sig);

    if (existingIdx !== -1) {
      state.savedCombos.splice(existingIdx, 1);
    } else {
      const title =
        state.mode === 'single'
          ? PROMPT_DB.elements[state.current.element].name
          : `${PROMPT_DB.elements[state.current.elementUpper].name} × ${PROMPT_DB.elements[state.current.elementLower].name}`;

      const subParts = [];
      if (state.depth === 'trio') {
        subParts.push(
          PROMPT_DB.bodyCenters[state.current.bodyCenter],
          PROMPT_DB.dynamics[state.current.dynamic].name
        );
      } else {
        subParts.push('Pure Element Focus');
      }
      if (isConnectionVisible()) subParts.push(PROMPT_DB.connections[state.current.connection]);
      if (state.wildcardEnabled) subParts.push(PROMPT_DB.wildcards[state.current.wildcard].text);

      state.savedCombos.unshift({
        sig,
        mode: state.mode,
        depth: state.depth,
        wildcardEnabled: state.wildcardEnabled,
        connectionVisible: isConnectionVisible(),
        current: { ...state.current },
        title: state.mode === 'partner' ? `Partner · ${title}` : state.mode === 'fusion' ? `Fusion · ${title}` : title,
        subtitle: subParts.join(' · ')
      });
      if (state.savedCombos.length > 30) state.savedCombos.pop();
    }

    saveFavoriteCombos();
    renderHistoryAndStarUI();
    renderSavedCombosList();
  }

  function loadSavedCombo(combo) {
    pushHistorySnapshot();
    if (state.arc.active && combo.mode !== 'single') {
      state.arc.active = false;
      renderArcStatus();
    }
    state.mode = combo.mode || 'single';
    dom.appShell.dataset.mode = state.mode;
    if (combo.depth) {
      state.depth = combo.depth;
      dom.appShell.dataset.depth = combo.depth;
    }

    if (combo.mode === 'partner' && combo.connectionVisible !== undefined) {
      state.prefs.partnerConnectionEnabled = Boolean(combo.connectionVisible);
      savePrefs();
    }

    state.wildcardEnabled = Boolean(combo.wildcardEnabled);
    dom.appShell.dataset.wildcard = state.wildcardEnabled ? 'on' : 'off';

    state.current = { ...state.current, ...combo.current };
    syncAllControlsUI();
    renderCards(['element', 'elementUpper', 'elementLower', 'connection', 'bodyCenter', 'dynamic', 'wildcard']);
    if (state.timerEnabled && !state.arc.active) resetTimerInterval();
    closeStudioDrawer();
  }

  function renderHistoryAndStarUI() {
    dom.undoBtn.disabled = state.history.length === 0;
    const isSaved = state.savedCombos.some((c) => c.sig === getCurrentComboSignature());
    dom.saveComboBtn.setAttribute('aria-pressed', String(isSaved));
    dom.saveComboBtn.setAttribute('aria-label', isSaved ? 'Remove bookmark' : 'Bookmark this prompt');
    dom.savedCountBadge.textContent = String(state.savedCombos.length);
  }

  function renderSavedCombosList() {
    if (state.savedCombos.length === 0) {
      dom.savedCombosList.innerHTML =
        '<div class="saved-empty">No saved combinations yet. Tap ★ beside DRAW whenever a movement spark hits.</div>';
      return;
    }

    dom.savedCombosList.innerHTML = '';
    state.savedCombos.forEach((combo, idx) => {
      const item = document.createElement('div');
      item.className = 'saved-item';

      const loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'saved-item-main';
      loadBtn.innerHTML = `<span class="saved-item-title"></span><span class="saved-item-sub"></span>`;
      loadBtn.querySelector('.saved-item-title').textContent = combo.title;
      loadBtn.querySelector('.saved-item-sub').textContent = combo.subtitle;
      loadBtn.addEventListener('click', () => loadSavedCombo(combo));

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'saved-item-del';
      delBtn.setAttribute('aria-label', `Remove ${combo.title}`);
      delBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
      delBtn.addEventListener('click', () => {
        state.savedCombos.splice(idx, 1);
        saveFavoriteCombos();
        renderHistoryAndStarUI();
        renderSavedCombosList();
      });

      item.append(loadBtn, delBtn);
      dom.savedCombosList.appendChild(item);
    });
  }

  // --------------------------------------------------------------------------
  // 11. Deck Filter & Movement Atlas Gallery
  // --------------------------------------------------------------------------
  function getTotalExcludedCount() {
    return Object.values(state.excluded).reduce((sum, set) => sum + set.size, 0);
  }

  function renderFilterPanel() {
    const groups = [
      { key: 'bodyCenters', title: 'Body Centers', minActive: 1, items: PROMPT_DB.bodyCenters },
      { key: 'dynamics', title: 'Dynamics · Time', minActive: 1, items: PROMPT_DB.dynamics.map((d) => d.name) },
      { key: 'wildcards', title: 'Wildcards', minActive: 1, items: PROMPT_DB.wildcards.map((w) => w.text) },
      { key: 'connections', title: 'Partner Connections', minActive: 1, items: PROMPT_DB.connections },
      { key: 'elements', title: 'Elements (min 2)', minActive: 2, items: PROMPT_DB.elements.map((e) => e.name) }
    ];

    dom.filterSections.innerHTML = '';

    groups.forEach((group) => {
      const section = document.createElement('div');
      const heading = document.createElement('h4');
      heading.className = 'filter-group-title';
      heading.textContent = group.title;

      const chipsWrap = document.createElement('div');
      chipsWrap.className = 'filter-chips';

      group.items.forEach((label) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        const isEx = state.excluded[group.key].has(label);
        chip.className = `filter-chip${isEx ? ' is-excluded' : ''}`;
        chip.setAttribute('aria-pressed', String(!isEx));
        chip.textContent = label;

        chip.addEventListener('click', () => {
          const set = state.excluded[group.key];
          if (set.has(label)) {
            set.delete(label);
          } else {
            if (group.key === 'wildcards') {
              const wcItem = PROMPT_DB.wildcards.find((w) => w.text === label);
              const targetScope = wcItem ? wcItem.scope : 'solo';
              const scopeItems = PROMPT_DB.wildcards.filter((w) => w.scope === targetScope);
              if (scopeItems.filter((w) => !set.has(w.text)).length <= 1) return;
            } else if (group.items.length - set.size <= group.minActive) {
              return;
            }
            set.add(label);
          }
          clearAllBags();
          savePrefs();
          renderFilterPanel();
          ensureCurrentNotExcluded();
          syncAllControlsUI();
        });

        chipsWrap.appendChild(chip);
      });

      section.append(heading, chipsWrap);
      dom.filterSections.appendChild(section);
    });

    const excludedCount = getTotalExcludedCount();
    dom.excludedCountBadge.hidden = excludedCount === 0;
    dom.excludedCountBadge.textContent = String(excludedCount);
  }

  function ensureCurrentNotExcluded() {
    const mutated = [];
    if (state.excluded.elements.has(PROMPT_DB.elements[state.current.element].name)) {
      state.current.element = dealFromBag('elements');
      state.current.elementCueIdx = nextElementCueIdx(state.current.element);
      mutated.push('element');
    }
    if (state.excluded.elements.has(PROMPT_DB.elements[state.current.elementUpper].name)) {
      state.current.elementUpper = dealFromBag('elements', [], { forbidIndices: [state.current.elementLower] });
      state.current.elementUpperCueIdx = nextElementCueIdx(state.current.elementUpper);
      mutated.push('elementUpper');
    }
    if (state.excluded.elements.has(PROMPT_DB.elements[state.current.elementLower].name)) {
      state.current.elementLower = dealFromBag('elements', [], { forbidIndices: [state.current.elementUpper] });
      state.current.elementLowerCueIdx = nextElementCueIdx(state.current.elementLower);
      mutated.push('elementLower');
    }
    if (state.excluded.bodyCenters.has(PROMPT_DB.bodyCenters[state.current.bodyCenter])) {
      state.current.bodyCenter = dealFromBag('bodyCenters');
      mutated.push('bodyCenter');
    }
    if (state.excluded.dynamics.has(PROMPT_DB.dynamics[state.current.dynamic].name)) {
      state.current.dynamic = dealFromBag('dynamics');
      state.current.dynamicCueIdx = nextDynamicCueIdx(state.current.dynamic);
      mutated.push('dynamic');
    }
    if (state.excluded.wildcards.has(PROMPT_DB.wildcards[state.current.wildcard].text)) {
      state.current.wildcard = dealFromBag('wildcards', [], { preferPartnerOnly: state.mode === 'partner' });
      mutated.push('wildcard');
    }
    if (state.excluded.connections.has(PROMPT_DB.connections[state.current.connection])) {
      state.current.connection = dealFromBag('connections');
      mutated.push('connection');
    }
    if (mutated.length > 0) renderCards(mutated);
  }

  function renderMovementGuide() {
    if (dom.elementsGallery) {
      dom.elementsGallery.innerHTML = '';
      PROMPT_DB.elements.forEach((el, idx) => {
        const card = document.createElement('article');
        card.className = 'el-guide-card';
        card.style.setProperty('--eg-color', el.color);
        card.style.setProperty('--eg-rgb', hexToRgbString(el.color));

        const artWrap = document.createElement('div');
        artWrap.className = 'el-guide-art';
        artWrap.innerHTML = `<img src="${el.art}" alt="${el.name} elemental artwork" loading="lazy" /><span class="el-guide-art-badge">${el.name}</span>`;

        const body = document.createElement('div');
        body.className = 'el-guide-body';

        const cue = document.createElement('div');
        cue.className = 'el-guide-cue';
        cue.textContent = el.cue;

        const sensory = document.createElement('p');
        sensory.className = 'el-guide-sensory';
        sensory.textContent = el.sensory;

        const ul = document.createElement('ul');
        ul.className = 'el-guide-examples';
        el.examples.forEach((ex) => {
          const li = document.createElement('li');
          li.textContent = ex;
          ul.appendChild(li);
        });

        const foot = document.createElement('div');
        foot.className = 'el-guide-footer';
        const loadBtn = document.createElement('button');
        loadBtn.type = 'button';
        loadBtn.className = 'guide-load-btn';
        loadBtn.textContent = `Practice ${el.name}`;
        loadBtn.addEventListener('click', () => {
          pushHistorySnapshot();
          if (state.mode === 'single') {
            if (state.arc.active) {
              state.arc.active = false;
              renderArcStatus();
            }
            const avoid = state.current.element === idx ? state.current.elementCueIdx : null;
            state.current.element = idx;
            state.current.elementCueIdx = nextElementCueIdx(idx, avoid);
            renderCards(['element']);
          } else {
            const avoid = state.current.elementUpper === idx ? state.current.elementUpperCueIdx : null;
            state.current.elementUpper = idx;
            state.current.elementUpperCueIdx = nextElementCueIdx(idx, avoid);
            if (state.current.elementLower === idx) {
              state.current.elementLower = dealFromBag('elements', [], { forbidIndices: [idx] });
              state.current.elementLowerCueIdx = nextElementCueIdx(state.current.elementLower);
            }
            renderCards(['elementUpper', 'elementLower']);
          }
          if (AudioEngine) AudioEngine.playDrawAccent(el.name);
          closeStudioDrawer();
        });
        foot.appendChild(loadBtn);

        body.append(cue, sensory, ul, foot);
        card.append(artWrap, body);
        dom.elementsGallery.appendChild(card);
      });
    }

    if (dom.dynamicsGallery) {
      dom.dynamicsGallery.innerHTML = '';
      PROMPT_DB.dynamics.forEach((dyn, idx) => {
        const card = document.createElement('article');
        card.className = 'dyn-guide-card';

        const top = document.createElement('div');
        top.className = 'dyn-guide-top';
        const title = document.createElement('h4');
        title.className = 'dyn-guide-title';
        title.textContent = dyn.name;
        const curve = document.createElement('div');
        curve.className = 'dyn-curve-box';
        curve.setAttribute('aria-hidden', 'true');
        curve.innerHTML = dyn.curveSvg;
        top.append(title, curve);

        const cue = document.createElement('p');
        cue.className = 'dyn-guide-cue';
        cue.textContent = dyn.cues[0];

        const ul = document.createElement('ul');
        ul.className = 'dyn-guide-examples';
        dyn.examples.forEach((ex) => {
          const li = document.createElement('li');
          li.textContent = ex;
          ul.appendChild(li);
        });

        const foot = document.createElement('div');
        foot.className = 'el-guide-footer';
        const loadBtn = document.createElement('button');
        loadBtn.type = 'button';
        loadBtn.className = 'guide-load-btn';
        loadBtn.textContent = `Try ${dyn.name}`;
        loadBtn.addEventListener('click', () => {
          pushHistorySnapshot();
          if (state.depth === 'pure') setDepth('trio');
          const avoid = state.current.dynamic === idx ? state.current.dynamicCueIdx : null;
          state.current.dynamic = idx;
          state.current.dynamicCueIdx = nextDynamicCueIdx(idx, avoid);
          renderCards(['dynamic']);
          closeStudioDrawer();
        });
        foot.appendChild(loadBtn);

        card.append(top, cue, ul, foot);
        dom.dynamicsGallery.appendChild(card);
      });
    }
  }

  // --------------------------------------------------------------------------
  // 12. Deck Drawing, Evolve Mode & 5-Min Warm-Up Arc
  // --------------------------------------------------------------------------
  let allLockedToastTimer = null;

  function showAllLockedFeedback() {
    const activeLocked = [];
    if (state.mode === 'single') {
      activeLocked.push(dom.singleElementSlot);
    } else {
      activeLocked.push(dom.upperElementSlot, dom.lowerElementSlot);
    }
    if (isConnectionVisible()) activeLocked.push(dom.connectionBridge);
    if (state.depth === 'trio') activeLocked.push(dom.bodyCenterCard, dom.dynamicCard);
    if (state.wildcardEnabled) activeLocked.push(dom.wildcardCard);

    activeLocked.forEach(triggerLockedNudge);

    dom.drawBtnLabel.textContent = 'ALL LOCKED';
    clearTimeout(allLockedToastTimer);
    allLockedToastTimer = setTimeout(() => {
      dom.drawBtnLabel.textContent = 'DRAW';
    }, 1100);
  }

  function getUnlockedActiveSlots() {
    const slots = [];
    if (state.mode === 'single') {
      if (!state.locks.element && !state.arc.active) slots.push('element');
    } else {
      if (!state.locks.elementUpper) slots.push('elementUpper');
      if (!state.locks.elementLower) slots.push('elementLower');
    }
    if (isConnectionVisible() && !state.locks.connection) slots.push('connection');
    if (state.depth === 'trio') {
      if (!state.locks.bodyCenter) slots.push('bodyCenter');
      if (!state.locks.dynamic) slots.push('dynamic');
    }
    if (state.wildcardEnabled && !state.locks.wildcard) slots.push('wildcard');
    return slots;
  }

  function mutateSlot(slotKey) {
    if (slotKey === 'element') {
      state.current.element = dealFromBag('elements', [state.current.element]);
      state.current.elementCueIdx = nextElementCueIdx(state.current.element);
    } else if (slotKey === 'elementUpper') {
      state.current.elementUpper = dealFromBag('elements', [state.current.elementUpper], {
        forbidIndices: [state.current.elementLower]
      });
      state.current.elementUpperCueIdx = nextElementCueIdx(state.current.elementUpper);
    } else if (slotKey === 'elementLower') {
      state.current.elementLower = dealFromBag('elements', [state.current.elementLower], {
        forbidIndices: [state.current.elementUpper]
      });
      state.current.elementLowerCueIdx = nextElementCueIdx(state.current.elementLower);
    } else if (slotKey === 'connection') {
      state.current.connection = dealFromBag('connections', [state.current.connection]);
    } else if (slotKey === 'bodyCenter') {
      state.current.bodyCenter = dealFromBag('bodyCenters', [state.current.bodyCenter]);
    } else if (slotKey === 'dynamic') {
      state.current.dynamic = dealFromBag('dynamics', [state.current.dynamic]);
      state.current.dynamicCueIdx = nextDynamicCueIdx(state.current.dynamic);
    } else if (slotKey === 'wildcard') {
      state.current.wildcard = dealFromBag('wildcards', [state.current.wildcard], {
        preferPartnerOnly: state.mode === 'partner'
      });
    }
  }

  function pickNextEvolveSlot(unlockedSlots) {
    let bag = state.bags.evolveSlots.filter((s) => unlockedSlots.includes(s));
    if (bag.length === 0) {
      bag = shuffleArray(unlockedSlots);
      if (bag.length > 1 && bag[0] === state.bags.lastEvolvedSlot) {
        [bag[0], bag[1]] = [bag[1], bag[0]];
      }
    }
    const chosen = bag.shift();
    state.bags.evolveSlots = bag;
    state.bags.lastEvolvedSlot = chosen;
    return chosen;
  }

  function drawShift({ fromTimer = false, forceSlots = null } = {}) {
    clearTimeout(allLockedToastTimer);
    dom.drawBtnLabel.textContent = 'DRAW';

    const unlockedSlots = forceSlots
      ? forceSlots.filter((s) => !state.locks[s])
      : getUnlockedActiveSlots();

    if (unlockedSlots.length === 0) {
      if (!fromTimer) showAllLockedFeedback();
      return false;
    }

    pushHistorySnapshot();

    let slotsToMutate;
    if (forceSlots) {
      slotsToMutate = unlockedSlots;
    } else if (state.prefs.evolveMode && unlockedSlots.length > 1) {
      let candidates = unlockedSlots.slice();
      const eligibleEls = getEligibleIndices('elements');
      if (state.mode !== 'single' && eligibleEls.length <= 2) {
        const upperUnlocked = candidates.includes('elementUpper');
        const lowerUnlocked = candidates.includes('elementLower');
        if (upperUnlocked !== lowerUnlocked) {
          const filtered = candidates.filter((s) => s !== 'elementUpper' && s !== 'elementLower');
          if (filtered.length > 0) candidates = filtered;
        }
      }
      const picked = pickNextEvolveSlot(candidates);
      if (
        state.mode !== 'single' &&
        eligibleEls.length <= 2 &&
        (picked === 'elementUpper' || picked === 'elementLower') &&
        candidates.includes('elementUpper') &&
        candidates.includes('elementLower')
      ) {
        slotsToMutate = ['elementUpper', 'elementLower'];
      } else {
        slotsToMutate = [picked];
      }
    } else {
      slotsToMutate = unlockedSlots;
    }

    const hasBothDual =
      slotsToMutate.includes('elementUpper') && slotsToMutate.includes('elementLower');
    if (hasBothDual) {
      const nextUpper = dealFromBag('elements', [state.current.elementUpper]);
      const nextLower = dealFromBag('elements', [state.current.elementLower], {
        forbidIndices: [nextUpper]
      });
      state.current.elementUpper = nextUpper;
      state.current.elementUpperCueIdx = nextElementCueIdx(nextUpper);
      state.current.elementLower = nextLower;
      state.current.elementLowerCueIdx = nextElementCueIdx(nextLower);
    }

    slotsToMutate.forEach((slot) => {
      if (hasBothDual && (slot === 'elementUpper' || slot === 'elementLower')) return;
      mutateSlot(slot);
    });

    renderCards(slotsToMutate);

    const [primaryElName] = getActiveElementNames();

    if (fromTimer) {
      if (AudioEngine) AudioEngine.playElementChime(primaryElName, 1);
      announceChangedPrompts(slotsToMutate, { afterChime: true });
    } else {
      // AAA tactile sonic accent on manual draw!
      if (AudioEngine) AudioEngine.playDrawAccent(primaryElName);
      announceChangedPrompts(slotsToMutate, { afterChime: false });
      if (state.timerEnabled && !state.arc.active) {
        resetTimerInterval();
      }
    }

    return true;
  }

  // --------------------------------------------------------------------------
  // 13. 5-Minute Elemental Warm-Up Arc & Completion Celebration
  // --------------------------------------------------------------------------
  function renderArcStatus() {
    dom.appShell.dataset.arc = state.arc.active ? 'on' : 'off';
    dom.arcStatusPill.hidden = !state.arc.active;
    if (dom.mirrorArcLabel) dom.mirrorArcLabel.hidden = !state.arc.active;
    syncAllControlsUI();
    if (!state.arc.active) return;

    const el = PROMPT_DB.elements[state.arc.elementIndex];
    const stepText = `${el.name} · ${state.arc.elementIndex + 1} of 5`;
    dom.arcStepLabel.textContent = stepText;
    if (dom.mirrorArcLabel) dom.mirrorArcLabel.textContent = `${el.name} ${state.arc.elementIndex + 1}/5`;

    dom.arcDots.innerHTML = '';
    PROMPT_DB.elements.forEach((item, idx) => {
      const dot = document.createElement('span');
      dot.className = 'arc-dot';
      dot.style.background = item.color;
      dot.style.color = item.color;
      if (idx < state.arc.elementIndex) dot.classList.add('is-done');
      if (idx === state.arc.elementIndex) dot.classList.add('is-current');
      dom.arcDots.appendChild(dot);
    });
  }

  function startElementalArc() {
    pushHistorySnapshot();
    clearTimeout(allLockedToastTimer);
    dom.drawBtnLabel.textContent = 'DRAW';
    dom.completeOverlay.hidden = true;

    if (state.mode !== 'single') {
      state.mode = 'single';
      dom.appShell.dataset.mode = 'single';
    }
    state.locks.element = false;
    state.arc.active = true;
    state.arc.elementIndex = 0;
    state.arc.subStep = 0;

    state.current.element = 0;
    state.current.elementCueIdx = nextElementCueIdx(0);
    const mutated = ['element'];

    if (state.depth === 'trio') {
      if (!state.locks.bodyCenter) {
        state.current.bodyCenter = dealFromBag('bodyCenters', [state.current.bodyCenter]);
        mutated.push('bodyCenter');
      }
      if (!state.locks.dynamic) {
        state.current.dynamic = dealFromBag('dynamics', [state.current.dynamic]);
        state.current.dynamicCueIdx = nextDynamicCueIdx(state.current.dynamic);
        mutated.push('dynamic');
      }
    }
    if (state.wildcardEnabled && !state.locks.wildcard) {
      state.current.wildcard = dealFromBag('wildcards', [state.current.wildcard]);
      mutated.push('wildcard');
    }

    state.durationMode = 'arc';
    state.tapTimestamps = [];
    state.timerEnabled = true;
    dom.appShell.dataset.timer = 'on';

    renderArcStatus();
    renderCards(mutated);

    if (AudioEngine) {
      AudioEngine.ensureContext();
      AudioEngine.setCustomBpm(null);
      AudioEngine.playElementChime('Earth', 0.9);
    }
    announceChangedPrompts(mutated, { afterChime: true });

    resetTimerInterval();
    setTimerRunning(true);
  }

  function advanceArcStep() {
    state.arc.subStep += 1;

    if (state.arc.subStep < 3) {
      if (state.depth === 'trio') {
        const subSlots = state.wildcardEnabled
          ? ['bodyCenter', 'dynamic', 'wildcard']
          : ['bodyCenter', 'dynamic'];
        drawShift({ fromTimer: true, forceSlots: subSlots });
      } else {
        // In Pure 1 mode, refresh imagery cue softly inside the same Element
        state.current.elementCueIdx = nextElementCueIdx(
          state.current.element,
          state.current.elementCueIdx
        );
        renderCards(['element']);
        if (AudioEngine) {
          AudioEngine.playElementChime(PROMPT_DB.elements[state.current.element].name, 0.55);
        }
      }
      return true;
    }

    state.arc.subStep = 0;
    state.arc.elementIndex += 1;

    if (state.arc.elementIndex >= PROMPT_DB.elements.length) {
      state.arc.active = false;
      renderArcStatus();
      setTimerRunning(false);
      if (AudioEngine) AudioEngine.playElementChime('Aether', 1);
      if (state.prefs.voiceEnabled) {
        speakText('Five minute warm up complete.', 320);
      }
      // Show celebratory Session Complete overlay!
      dom.completeTitle.textContent = 'Five-Minute Arc Complete';
      dom.completeSummary.textContent =
        'You moved through Earth, Water, Fire, Air, and Aether with full presence.';
      dom.completeOverlay.hidden = false;
      return false;
    }

    pushHistorySnapshot();
    state.locks.element = false;
    state.current.element = state.arc.elementIndex;
    state.current.elementCueIdx = nextElementCueIdx(state.current.element);
    const mutated = ['element'];

    if (state.depth === 'trio') {
      if (!state.locks.bodyCenter) {
        state.current.bodyCenter = dealFromBag('bodyCenters', [state.current.bodyCenter]);
        mutated.push('bodyCenter');
      }
      if (!state.locks.dynamic) {
        state.current.dynamic = dealFromBag('dynamics', [state.current.dynamic]);
        state.current.dynamicCueIdx = nextDynamicCueIdx(state.current.dynamic);
        mutated.push('dynamic');
      }
    }
    if (state.wildcardEnabled && !state.locks.wildcard) {
      state.current.wildcard = dealFromBag('wildcards', [state.current.wildcard]);
      mutated.push('wildcard');
    }

    renderArcStatus();
    renderCards(mutated);

    const elName = PROMPT_DB.elements[state.current.element].name;
    if (AudioEngine) AudioEngine.playElementChime(elName, 1);
    announceChangedPrompts(mutated, { afterChime: true });
    return true;
  }

  // --------------------------------------------------------------------------
  // 14. Branded Prompt Card PNG Export (Shareable Oracle Card)
  // --------------------------------------------------------------------------
  async function exportPromptCardPng() {
    const width = 1080;
    const height = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const primaryEl =
      state.mode === 'single'
        ? PROMPT_DB.elements[state.current.element]
        : PROMPT_DB.elements[state.current.elementUpper];

    // Background obsidian fill
    ctx.fillStyle = '#0b0c10';
    ctx.fillRect(0, 0, width, height);

    // Draw elemental painting
    try {
      const img = await new Promise((resolve, reject) => {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = primaryEl.art;
      });
      const scale = Math.max(width / img.width, (height * 0.72) / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const dx = width - drawW * 0.88;
      const dy = 0;
      ctx.drawImage(img, dx, dy, drawW, drawH);
    } catch {
      // Fallback gradient if image unavailable
    }

    // Theatrical bottom-up vignette
    const grad = ctx.createLinearGradient(0, height * 0.25, 0, height);
    grad.addColorStop(0, 'rgba(11, 12, 16, 0.08)');
    grad.addColorStop(0.5, 'rgba(11, 12, 16, 0.78)');
    grad.addColorStop(0.82, 'rgba(11, 12, 16, 0.96)');
    grad.addColorStop(1, '#0b0c10');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Fine gold gallery frame
    ctx.strokeStyle = 'rgba(226, 192, 120, 0.42)';
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 42, width - 84, height - 84);

    // Top brand header
    ctx.fillStyle = '#e2c078';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('THE ELEMENTAL DECK  ·  FLEUR DE DANCE', width / 2, 102);

    // Main Element Title
    ctx.textAlign = 'left';
    const leftX = 88;
    let cursorY = state.depth === 'trio' ? 840 : 940;

    ctx.fillStyle = '#e2c078';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    const modeLabel =
      state.mode === 'single' ? 'ELEMENT' : state.mode === 'partner' ? 'PARTNER FLOW' : 'FUSION FLOW';
    ctx.fillText(modeLabel, leftX, cursorY - 96);

    ctx.fillStyle = '#f6f2ea';
    ctx.font = '700 108px "Cinzel", Georgia, serif';
    const mainHeading =
      state.mode === 'single'
        ? primaryEl.name
        : `${primaryEl.name} × ${PROMPT_DB.elements[state.current.elementLower].name}`;
    ctx.fillText(mainHeading, leftX, cursorY);

    ctx.fillStyle = primaryEl.color;
    ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(primaryEl.cue.toUpperCase(), leftX, cursorY + 48);

    ctx.fillStyle = 'rgba(246, 242, 234, 0.92)';
    ctx.font = 'italic 500 44px "Cormorant Garamond", Georgia, serif';
    const activeImagery = primaryEl.imagery[state.current.elementCueIdx % primaryEl.imagery.length];
    ctx.fillText(`“${activeImagery}”`, leftX, cursorY + 110);

    if (state.depth === 'trio') {
      // Hairline divider
      ctx.strokeStyle = 'rgba(226, 192, 120, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(leftX, cursorY + 154);
      ctx.lineTo(width - leftX, cursorY + 154);
      ctx.stroke();

      const centerName = PROMPT_DB.bodyCenters[state.current.bodyCenter];
      const dynName = PROMPT_DB.dynamics[state.current.dynamic].name;

      ctx.fillStyle = 'rgba(214, 205, 190, 0.65)';
      ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('BODY CENTER', leftX, cursorY + 206);
      ctx.fillText('DYNAMIC · TIME', width / 2 + 20, cursorY + 206);

      ctx.fillStyle = '#f6f2ea';
      ctx.font = '600 42px "Cinzel", Georgia, serif';
      ctx.fillText(centerName, leftX, cursorY + 258);
      ctx.fillText(dynName, width / 2 + 20, cursorY + 258);
    }

    // Bottom URL signature
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(226, 192, 120, 0.72)';
    ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('fleurdedance.com/movement-games', width / 2, height - 74);

    try {
      const link = document.createElement('a');
      link.download = `elemental-deck-${primaryEl.name.toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch {
      // Ignore canvas export failures on restricted environments
    }
  }

  // --------------------------------------------------------------------------
  // 15. Mode, Depth, Audio & Studio Controls Sync
  // --------------------------------------------------------------------------
  function setDepth(nextDepth) {
    if (nextDepth !== 'pure' && nextDepth !== 'trio') return;
    state.depth = nextDepth;
    dom.appShell.dataset.depth = nextDepth;
    savePrefs();
    syncAllControlsUI();
    renderHistoryAndStarUI();
  }

  function setMode(newMode) {
    if (newMode === 'arc') {
      closeAllPopovers();
      primeSpeech();
      startElementalArc();
      return;
    }

    if (state.mode === newMode && !state.arc.active) {
      closeAllPopovers();
      return;
    }

    if (state.arc.active) {
      state.arc.active = false;
      setTimerRunning(false);
      state.timerEnabled = false;
      dom.appShell.dataset.timer = 'off';
      state.durationMode = '30';
      renderArcStatus();
    }

    const prevMode = state.mode;
    state.mode = newMode;
    dom.appShell.dataset.mode = newMode;

    const mutated = [];
    if (newMode === 'fusion' || newMode === 'partner') {
      if (prevMode === 'single') {
        state.current.elementUpper = state.current.element;
        state.current.elementUpperCueIdx = state.current.elementCueIdx;
        state.locks.elementUpper = state.locks.element;
        state.locks.elementLower = false;
      }
      if (state.current.elementLower === state.current.elementUpper) {
        state.current.elementLower = dealFromBag('elements', [], {
          forbidIndices: [state.current.elementUpper]
        });
        state.current.elementLowerCueIdx = nextElementCueIdx(state.current.elementLower);
      }
      mutated.push('elementUpper', 'elementLower');

      if (newMode === 'partner') {
        if (isConnectionVisible() && !state.locks.connection) {
          state.current.connection = dealFromBag('connections', [state.current.connection]);
          mutated.push('connection');
        }
        if (state.wildcardEnabled && !state.locks.wildcard) {
          state.current.wildcard = dealFromBag('wildcards', [state.current.wildcard], {
            preferPartnerOnly: true
          });
          mutated.push('wildcard');
        }
      }
    } else {
      state.current.element = state.current.elementUpper;
      state.current.elementCueIdx = state.current.elementUpperCueIdx;
      state.locks.element = state.locks.elementUpper;
      mutated.push('element');
    }

    if (newMode !== 'partner' && state.prefs.wildcardScope === 'solo') {
      const currentWc = PROMPT_DB.wildcards[state.current.wildcard];
      if (currentWc && currentWc.scope !== 'solo') {
        state.current.wildcard = dealFromBag('wildcards', [state.current.wildcard]);
        if (state.wildcardEnabled) mutated.push('wildcard');
      }
    }

    syncAllControlsUI();
    renderCards(mutated);
    closeAllPopovers();
  }

  function setSoundtrackEnabled(enabled) {
    state.soundtrackEnabled = Boolean(enabled);
    if (AudioEngine) {
      const isPhrase = state.durationMode === '4x8' || state.durationMode === '8x8';
      AudioEngine.setCustomBpm(isPhrase ? state.bpm : null);
      AudioEngine.setSoundtrackVolume(state.soundtrackVolume);
      syncAudioActiveElements();
      AudioEngine.setSoundtrackEnabled(state.soundtrackEnabled);
    }
    syncAllControlsUI();
    syncWakeLock();
  }

  function toggleWildcard() {
    state.wildcardEnabled = !state.wildcardEnabled;
    dom.appShell.dataset.wildcard = state.wildcardEnabled ? 'on' : 'off';
    syncAllControlsUI();

    if (state.wildcardEnabled && !state.locks.wildcard) {
      state.current.wildcard = dealFromBag('wildcards', [state.current.wildcard], {
        preferPartnerOnly: state.mode === 'partner'
      });
      renderCards(['wildcard']);
    } else {
      renderCards([]);
    }
  }

  function toggleWildcardScope() {
    const nextScope = state.prefs.wildcardScope === 'solo' ? 'all' : 'solo';
    state.prefs.wildcardScope = nextScope;
    state.bags.wildcards = [];
    savePrefs();
    syncAllControlsUI();

    const currentWc = PROMPT_DB.wildcards[state.current.wildcard];
    if (state.mode !== 'partner' && nextScope === 'solo' && currentWc && currentWc.scope !== 'solo') {
      state.current.wildcard = dealFromBag('wildcards', [state.current.wildcard]);
      renderCards(state.wildcardEnabled ? ['wildcard'] : []);
    }
  }

  function toggleLock(targetKey) {
    if (!(targetKey in state.locks)) return;
    state.locks[targetKey] = !state.locks[targetKey];
    renderLockStates();
  }

  function resetDeck() {
    Object.keys(state.locks).forEach((key) => {
      state.locks[key] = false;
    });

    state.arc.active = false;
    state.timerEnabled = false;
    dom.appShell.dataset.timer = 'off';
    setWarningVisual(false);
    setTimerRunning(false);
    setDurationMode('30');
    renderArcStatus();

    state.wildcardEnabled = false;
    dom.appShell.dataset.wildcard = 'off';
    state.mode = 'single';
    dom.appShell.dataset.mode = 'single';

    cancelSpeech();
    clearAllBags();
    state.history = [];
    state.tapTimestamps = [];

    state.current.element = dealFromBag('elements', [state.current.element]);
    state.current.elementCueIdx = nextElementCueIdx(state.current.element);
    state.current.elementUpper = state.current.element;
    state.current.elementUpperCueIdx = state.current.elementCueIdx;
    state.current.elementLower = state.current.elementUpper;
    state.current.elementLowerCueIdx = state.current.elementUpperCueIdx;
    state.current.bodyCenter = dealFromBag('bodyCenters', [state.current.bodyCenter]);
    state.current.dynamic = dealFromBag('dynamics', [state.current.dynamic]);
    state.current.dynamicCueIdx = nextDynamicCueIdx(state.current.dynamic);
    state.current.wildcard = dealFromBag('wildcards', [state.current.wildcard]);
    state.current.connection = dealFromBag('connections', [state.current.connection]);

    syncAllControlsUI();
    renderCards(['element', 'bodyCenter', 'dynamic']);
    closeStudioDrawer();
  }

  function setMirrorMode(enabled, { syncBrowserFullscreen = true } = {}) {
    if (state.mirrorMode === enabled) return;
    state.mirrorMode = enabled;
    dom.appShell.dataset.mirror = enabled ? 'on' : 'off';
    dom.mirrorHud.hidden = !enabled;
    dom.mirrorTimerPill.hidden = !(enabled && state.timerEnabled);
    if (enabled) {
      closeAllPopovers();
      closeStudioDrawer();
      closeFeelPeek();
    }

    if (syncBrowserFullscreen) {
      try {
        if (enabled && document.documentElement.requestFullscreen && !document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else if (!enabled && document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      } catch {
        // Fallback CSS Mirror Mode works everywhere
      }
    }

    syncWakeLock();
  }

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && state.mirrorMode) {
      setMirrorMode(false, { syncBrowserFullscreen: false });
    }
  });

  function syncAllControlsUI() {
    // Mode pill label
    const modeNames = { single: 'Solo Flow', fusion: 'Fusion', partner: 'Partner' };
    const pureSuffix = state.depth === 'pure' ? ' · Element Only' : '';
    dom.modePillLabel.textContent = state.arc.active
      ? '5m Warm-Up Arc'
      : `${modeNames[state.mode]}${pureSuffix}`;

    dom.modeSingleBtn.classList.toggle('is-active', state.mode === 'single' && !state.arc.active);
    dom.modeArcBtn.classList.toggle('is-active', state.arc.active);
    dom.modeFusionBtn.classList.toggle('is-active', state.mode === 'fusion');
    dom.modePartnerBtn.classList.toggle('is-active', state.mode === 'partner');

    dom.depthBtns.forEach((btn) => {
      const active = btn.dataset.depthSelect === state.depth;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Timer UI
    dom.timerToggleBtn.setAttribute('aria-pressed', String(state.timerEnabled));
    dom.timerToggleBtn.classList.toggle('is-active', state.timerEnabled);
    dom.timerStateText.textContent = state.timerEnabled ? 'On' : 'Off';
    dom.timerPopoverBtn.classList.toggle('is-active', state.timerEnabled);
    dom.railTimerReadout.hidden = !state.timerEnabled;
    dom.stageTimerTrack.hidden = !state.timerEnabled;
    dom.timerControlsRow.hidden = !state.timerEnabled;
    dom.mirrorTimerPill.hidden = !(state.mirrorMode && state.timerEnabled);

    const isPhraseMode = state.durationMode === '4x8' || state.durationMode === '8x8';
    dom.tapBpmRow.hidden = !isPhraseMode;
    dom.bpmValueLabel.textContent = `${state.bpm} BPM`;

    dom.durationBtns.forEach((btn) => {
      const active = btn.dataset.duration === state.durationMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Audio UI
    dom.soundtrackToggleBtn.setAttribute('aria-pressed', String(state.soundtrackEnabled));
    dom.soundtrackToggleBtn.classList.toggle('is-active', state.soundtrackEnabled);
    dom.soundtrackStateText.textContent = state.soundtrackEnabled ? 'On' : 'Off';
    dom.soundtrackVolRow.hidden = !state.soundtrackEnabled;
    dom.soundtrackVolumeSlider.value = String(Math.round(state.soundtrackVolume * 100));
    dom.soundtrackVolumeValue.textContent = `${Math.round(state.soundtrackVolume * 100)}%`;

    dom.audioToggleBtn.setAttribute('aria-pressed', String(state.audioEnabled));
    dom.audioToggleBtn.classList.toggle('is-active', state.audioEnabled);
    dom.audioStateLabel.textContent = state.audioEnabled ? 'On' : 'Off';
    if (AudioEngine) AudioEngine.setChimeEnabled(state.audioEnabled);

    dom.voiceToggleBtn.setAttribute('aria-pressed', String(state.prefs.voiceEnabled));
    dom.voiceToggleBtn.classList.toggle('is-active', state.prefs.voiceEnabled);
    dom.voiceStateText.textContent = state.prefs.voiceEnabled ? 'On' : 'Off';
    if (!speechSupported) dom.voiceToggleBtn.disabled = true;

    const anyAudioLive = state.soundtrackEnabled || state.prefs.voiceEnabled;
    dom.audioActiveDot.hidden = !anyAudioLive;
    dom.audioPopoverBtn.classList.toggle('is-active', anyAudioLive);

    // Drawer Settings
    dom.wildcardToggleBtn.setAttribute('aria-pressed', String(state.wildcardEnabled));
    dom.wildcardToggleBtn.classList.toggle('is-active', state.wildcardEnabled);
    dom.wildcardStateText.textContent = state.wildcardEnabled ? 'On' : 'Off';

    dom.evolveToggleBtn.setAttribute('aria-pressed', String(state.prefs.evolveMode));
    dom.evolveToggleBtn.classList.toggle('is-active', state.prefs.evolveMode);
    dom.evolveStateText.textContent = state.prefs.evolveMode ? 'On' : 'Off';
    dom.appShell.dataset.evolve = state.prefs.evolveMode ? 'on' : 'off';
    dom.evolveBadge.hidden = !state.prefs.evolveMode;

    dom.connectionLensToggleBtn.setAttribute('aria-pressed', String(state.prefs.partnerConnectionEnabled));
    dom.connectionLensToggleBtn.classList.toggle('is-active', state.prefs.partnerConnectionEnabled);
    dom.connectionStateText.textContent = state.prefs.partnerConnectionEnabled ? 'On' : 'Off';

    const isAll = state.prefs.wildcardScope === 'all';
    dom.wildcardScopeBtn.setAttribute('aria-pressed', String(isAll));
    dom.wildcardScopeBtn.classList.toggle('is-active', isAll);
    dom.wildcardScopeLabel.textContent = isAll ? 'All' : 'Solo';

    dom.warningToggleBtn.setAttribute('aria-pressed', String(state.prefs.warningEnabled));
    dom.warningToggleBtn.classList.toggle('is-active', state.prefs.warningEnabled);
    dom.warningStateText.textContent = state.prefs.warningEnabled ? 'On' : 'Off';

    dom.tapStageToggleBtn.setAttribute('aria-pressed', String(state.prefs.tapStageEnabled));
    dom.tapStageToggleBtn.classList.toggle('is-active', state.prefs.tapStageEnabled);
    dom.tapStageStateText.textContent = state.prefs.tapStageEnabled ? 'On' : 'Off';
    dom.appShell.dataset.tapStage = state.prefs.tapStageEnabled ? 'on' : 'off';

    // Active modifiers badge on Studio Drawer icon
    let activeModCount = 0;
    if (state.wildcardEnabled) activeModCount++;
    if (state.prefs.evolveMode) activeModCount++;
    if (getTotalExcludedCount() > 0) activeModCount++;
    dom.drawerCountBadge.hidden = activeModCount === 0;
    dom.drawerCountBadge.textContent = String(activeModCount);
  }

  // --------------------------------------------------------------------------
  // 16. Wall-Clock Timer Engine (Background-Tab Safe)
  // --------------------------------------------------------------------------
  function getIntervalDurationMs() {
    if (state.durationMode === 'arc') return 20000;
    if (state.durationMode === '4x8') return Math.round((32 * 60000) / state.bpm);
    if (state.durationMode === '8x8') return Math.round((64 * 60000) / state.bpm);
    if (state.durationMode === 'random') return randomInt(15, 45) * 1000;
    return parseInt(state.durationMode, 10) * 1000;
  }

  function formatCountdown(ms) {
    const totalSeconds = Math.ceil(Math.max(0, ms) / 1000);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${String(secs).padStart(2, '0')}`;
  }

  function setWarningVisual(active) {
    dom.appShell.dataset.warning = active ? 'true' : 'false';
  }

  function renderTimerVisuals() {
    const { totalMs, remainingMs } = state.timer;
    const ratio = totalMs > 0 ? Math.max(0, Math.min(1, remainingMs / totalMs)) : 0;
    const formatted = formatCountdown(remainingMs);

    dom.timerCountdown.textContent = formatted;
    dom.railTimerReadout.textContent = formatted;
    dom.mirrorTimerCountdown.textContent = formatted;
    dom.timerProgressBar.style.transform = `scaleX(${ratio})`;
    dom.timerRingFill.style.strokeDasharray = `${RING_CIRCUMFERENCE}`;
    dom.timerRingFill.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - ratio)}`;
  }

  function stopTimerLoop() {
    if (state.timer.rafId !== null) {
      cancelAnimationFrame(state.timer.rafId);
      state.timer.rafId = null;
    }
    if (state.timer.intervalId !== null) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
    state.timer.nextShiftAt = null;
  }

  function resetTimerInterval() {
    const nextMs = getIntervalDurationMs();
    state.timer.totalMs = nextMs;
    state.timer.remainingMs = nextMs;
    state.timer.warningFired = false;
    state.timer.nextShiftAt = state.timerRunning ? Date.now() + nextMs : null;
    setWarningVisual(false);
    renderTimerVisuals();
  }

  function checkTimerProgress() {
    if (!state.timerEnabled || !state.timerRunning) {
      stopTimerLoop();
      return false;
    }

    const nowMs = Date.now();
    if (state.timer.nextShiftAt === null) {
      state.timer.nextShiftAt = nowMs + Math.max(0, state.timer.remainingMs);
    }

    const rawRemaining = state.timer.nextShiftAt - nowMs;
    state.timer.remainingMs = Math.max(0, rawRemaining);

    if (
      state.prefs.warningEnabled &&
      !state.timer.warningFired &&
      rawRemaining <= 3000 &&
      rawRemaining > 0
    ) {
      state.timer.warningFired = true;
      setWarningVisual(true);
      if (AudioEngine) AudioEngine.playWarningPreCue();
    }

    if (rawRemaining <= 0) {
      setWarningVisual(false);

      if (state.arc.active) {
        const keepGoing = advanceArcStep();
        if (!keepGoing) {
          state.timer.remainingMs = 0;
          renderTimerVisuals();
          return false;
        }
      } else {
        drawShift({ fromTimer: true });
      }

      const nextMs = getIntervalDurationMs();
      const isPhrase = state.durationMode === '4x8' || state.durationMode === '8x8';
      const overshoot = isPhrase ? Math.min(nextMs - 50, Math.max(0, -rawRemaining)) : 0;
      state.timer.totalMs = nextMs;
      state.timer.remainingMs = nextMs - overshoot;
      state.timer.warningFired = false;
      state.timer.nextShiftAt = Date.now() + state.timer.remainingMs;
    }

    renderTimerVisuals();
    return true;
  }

  function tickTimer() {
    if (!checkTimerProgress()) return;
    state.timer.rafId = requestAnimationFrame(tickTimer);
  }

  function setTimerRunning(running) {
    if (running && state.timerEnabled && state.durationMode === 'arc' && !state.arc.active) {
      startElementalArc();
      return;
    }

    if (!running && state.timer.nextShiftAt !== null) {
      state.timer.remainingMs = Math.max(0, state.timer.nextShiftAt - Date.now());
    }

    state.timerRunning = running;
    dom.playPauseBtn.classList.toggle('is-playing', running);
    dom.playPauseBtn.setAttribute('aria-label', running ? 'Pause timer' : 'Resume timer');
    dom.playPauseLabel.textContent = running ? 'Pause' : 'Play';
    if (dom.mirrorTimerState) dom.mirrorTimerState.textContent = running ? 'Pause' : 'Play';

    if (running && state.timerEnabled) {
      if (AudioEngine) AudioEngine.ensureContext();
      if (state.timer.remainingMs <= 0) {
        state.timer.remainingMs = getIntervalDurationMs();
        state.timer.totalMs = state.timer.remainingMs;
      }
      state.timer.nextShiftAt = Date.now() + state.timer.remainingMs;
      if (state.timer.intervalId === null) {
        state.timer.intervalId = setInterval(checkTimerProgress, 150);
      }
      if (state.timer.rafId === null) {
        state.timer.rafId = requestAnimationFrame(tickTimer);
      }
    } else {
      stopTimerLoop();
      renderTimerVisuals();
    }
    syncWakeLock();
  }

  function toggleTimerEnabled() {
    if (!state.timerEnabled && state.durationMode === 'arc') {
      startElementalArc();
      return;
    }

    state.timerEnabled = !state.timerEnabled;
    dom.appShell.dataset.timer = state.timerEnabled ? 'on' : 'off';

    if (state.timerEnabled) {
      if (AudioEngine) AudioEngine.ensureContext();
      primeSpeech();
      resetTimerInterval();
      setTimerRunning(true);
    } else {
      if (state.arc.active || state.durationMode === 'arc') {
        state.arc.active = false;
        state.durationMode = '30';
        renderArcStatus();
      }
      setWarningVisual(false);
      setTimerRunning(false);
    }
    syncAllControlsUI();
  }

  function setDurationMode(mode) {
    if (mode === 'arc') {
      startElementalArc();
      return;
    }

    state.arc.active = false;
    state.durationMode = mode;
    state.tapTimestamps = [];
    renderArcStatus();

    const isPhraseMode = mode === '4x8' || mode === '8x8';
    if (AudioEngine) AudioEngine.setCustomBpm(isPhraseMode ? state.bpm : null);
    syncAllControlsUI();
    resetTimerInterval();
  }

  function handleTapBpm() {
    const now = performance.now();
    const last = state.tapTimestamps[state.tapTimestamps.length - 1];
    if (last && now - last < 250) return;
    if (last && now - last > 1600) state.tapTimestamps = [];
    state.tapTimestamps.push(now);
    if (state.tapTimestamps.length > 6) state.tapTimestamps.shift();

    dom.tapBpmBtn.classList.add('is-tapped');
    setTimeout(() => dom.tapBpmBtn.classList.remove('is-tapped'), 110);

    if (state.tapTimestamps.length >= 2) {
      const intervals = [];
      for (let i = 1; i < state.tapTimestamps.length; i++) {
        intervals.push(state.tapTimestamps[i] - state.tapTimestamps[i - 1]);
      }
      intervals.sort((a, b) => a - b);
      const mid = Math.floor(intervals.length / 2);
      const medianMs =
        intervals.length % 2 === 1 ? intervals[mid] : (intervals[mid - 1] + intervals[mid]) / 2;
      state.bpm = Math.max(55, Math.min(180, Math.round(60000 / medianMs)));
      dom.bpmValueLabel.textContent = `${state.bpm} BPM`;
      if (AudioEngine) AudioEngine.setCustomBpm(state.bpm);
      savePrefs();
      resetTimerInterval();
    }
  }

  // --------------------------------------------------------------------------
  // 17. Welcome Gate Logic
  // --------------------------------------------------------------------------
  function openWelcomeGate() {
    closeAllPopovers();
    closeStudioDrawer();
    closeFeelPeek();
    dom.appShell.dataset.welcome = 'open';
  }

  function enterFromWelcome() {
    if (AudioEngine) AudioEngine.ensureContext();
    state.welcomed = true;
    dom.appShell.dataset.welcome = 'closed';

    if (state.welcomeChoice === 'arc') {
      setDepth('trio');
      startElementalArc();
    } else if (state.welcomeChoice === 'partner') {
      setDepth('trio');
      setMode('partner');
    } else {
      setDepth('trio');
      setMode('single');
    }

    savePrefs();

    if (dom.welcomeAmbienceCheck && dom.welcomeAmbienceCheck.checked) {
      setSoundtrackEnabled(true);
    }

    if (AudioEngine && !state.arc.active) {
      const [primaryEl] = getActiveElementNames();
      AudioEngine.playElementChime(primaryEl, 0.72);
    }
  }

  // --------------------------------------------------------------------------
  // 18. Event Listeners
  // --------------------------------------------------------------------------
  const returnToStart = (e) => {
    stopAllMediaAndTimers();
    openWelcomeGate();
    if (e && e.currentTarget) e.currentTarget.blur();
  };
  dom.brandHomeBtn.addEventListener('click', returnToStart);
  const backStartBtn = document.getElementById('backStartBtn');
  if (backStartBtn) backStartBtn.addEventListener('click', returnToStart);

  dom.modeMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePopover(dom.modeMenuBtn, dom.modePopover);
  });

  dom.timerPopoverBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePopover(dom.timerPopoverBtn, dom.timerPopover);
  });

  dom.audioPopoverBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePopover(dom.audioPopoverBtn, dom.audioPopover);
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.popover-anchor')) {
      closeAllPopovers();
    }
  });

  dom.modeSingleBtn.addEventListener('click', () => setMode('single'));
  dom.modeArcBtn.addEventListener('click', () => setMode('arc'));
  dom.modeFusionBtn.addEventListener('click', () => setMode('fusion'));
  dom.modePartnerBtn.addEventListener('click', () => setMode('partner'));

  dom.depthBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setDepth(btn.dataset.depthSelect);
    });
  });

  dom.pureToTrioBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setDepth('trio');
    e.currentTarget.blur();
  });

  dom.timerToggleBtn.addEventListener('click', () => toggleTimerEnabled());
  dom.durationBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!state.timerEnabled && btn.dataset.duration !== 'arc') {
        setDurationMode(btn.dataset.duration);
        toggleTimerEnabled();
      } else {
        setDurationMode(btn.dataset.duration);
      }
    });
  });
  dom.tapBpmBtn.addEventListener('click', () => handleTapBpm());
  dom.playPauseBtn.addEventListener('click', () => setTimerRunning(!state.timerRunning));
  dom.arcStopBtn.addEventListener('click', () => {
    state.arc.active = false;
    setTimerRunning(false);
    state.timerEnabled = false;
    dom.appShell.dataset.timer = 'off';
    state.durationMode = '30';
    renderArcStatus();
  });

  // Audio Controls
  dom.soundtrackToggleBtn.addEventListener('click', () => {
    setSoundtrackEnabled(!state.soundtrackEnabled);
  });

  dom.soundtrackVolumeSlider.addEventListener('input', (e) => {
    const val = Number(e.target.value) / 100;
    state.soundtrackVolume = val;
    dom.soundtrackVolumeValue.textContent = `${e.target.value}%`;
    if (AudioEngine) AudioEngine.setSoundtrackVolume(val);
    savePrefs();
  });

  dom.audioToggleBtn.addEventListener('click', () => {
    state.audioEnabled = !state.audioEnabled;
    savePrefs();
    syncAllControlsUI();
    if (state.audioEnabled && AudioEngine) {
      const [primaryEl] = getActiveElementNames();
      AudioEngine.playElementChime(primaryEl, 0.65);
    }
  });

  dom.voiceToggleBtn.addEventListener('click', () => {
    if (!speechSupported) return;
    state.prefs.voiceEnabled = !state.prefs.voiceEnabled;
    savePrefs();
    syncAllControlsUI();
    if (state.prefs.voiceEnabled) {
      speechPrimed = true;
      speakText('Voice callouts on', 0, { force: true });
    } else {
      cancelSpeech();
    }
  });

  // Studio Drawer
  dom.studioDrawerBtn.addEventListener('click', () => openStudioDrawer('controls'));
  dom.closeDrawerBtn.addEventListener('click', () => closeStudioDrawer());
  dom.studioDrawerBackdrop.addEventListener('click', () => closeStudioDrawer());
  dom.drawerTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchDrawerTab(tab.dataset.drawerTab));
  });

  dom.wildcardToggleBtn.addEventListener('click', () => toggleWildcard());
  dom.evolveToggleBtn.addEventListener('click', () => {
    state.prefs.evolveMode = !state.prefs.evolveMode;
    state.bags.evolveSlots = [];
    savePrefs();
    syncAllControlsUI();
  });
  dom.connectionLensToggleBtn.addEventListener('click', () => {
    state.prefs.partnerConnectionEnabled = !state.prefs.partnerConnectionEnabled;
    savePrefs();
    syncAllControlsUI();
    renderCards([]);
  });
  dom.wildcardScopeBtn.addEventListener('click', () => toggleWildcardScope());
  dom.warningToggleBtn.addEventListener('click', () => {
    state.prefs.warningEnabled = !state.prefs.warningEnabled;
    if (!state.prefs.warningEnabled) setWarningVisual(false);
    savePrefs();
    syncAllControlsUI();
  });
  dom.tapStageToggleBtn.addEventListener('click', () => {
    state.prefs.tapStageEnabled = !state.prefs.tapStageEnabled;
    savePrefs();
    syncAllControlsUI();
  });

  dom.mirrorToggleBtn.addEventListener('click', () => setMirrorMode(true));
  dom.exitMirrorBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setMirrorMode(false);
  });
  dom.mirrorTimerPill.addEventListener('click', (e) => {
    e.stopPropagation();
    setTimerRunning(!state.timerRunning);
  });

  dom.exportCardBtn.addEventListener('click', () => exportPromptCardPng());
  dom.resetBtn.addEventListener('click', () => resetDeck());

  // Feel-It Contextual Peek
  dom.singleFeelBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openFeelPeek('element');
  });
  dom.dynamicFeelBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openFeelPeek('dynamic');
  });
  dom.feelPeekCloseBtn.addEventListener('click', () => closeFeelPeek());
  dom.feelPeekBackdrop.addEventListener('click', (e) => {
    if (e.target === dom.feelPeekBackdrop) closeFeelPeek();
  });
  dom.feelOpenAtlasBtn.addEventListener('click', () => {
    closeFeelPeek();
    openStudioDrawer('atlas');
  });

  // Filter Presets
  dom.filterNoFloorBtn.addEventListener('click', () => {
    const activeBody = PROMPT_DB.bodyCenters.filter((b) => !state.excluded.bodyCenters.has(b));
    if (activeBody.length > 1 || !activeBody.includes('Knees')) {
      state.excluded.bodyCenters.add('Knees');
    }
    const floorWc = 'Floor-bound (one point stays connected)';
    const activeSoloWcs = PROMPT_DB.wildcards.filter(
      (w) => w.scope === 'solo' && !state.excluded.wildcards.has(w.text)
    );
    if (activeSoloWcs.length > 1 || !activeSoloWcs.some((w) => w.text === floorWc)) {
      state.excluded.wildcards.add(floorWc);
    }
    clearAllBags();
    savePrefs();
    renderFilterPanel();
    ensureCurrentNotExcluded();
    syncAllControlsUI();
  });

  dom.filterEnableAllBtn.addEventListener('click', () => {
    Object.values(state.excluded).forEach((set) => set.clear());
    clearAllBags();
    savePrefs();
    renderFilterPanel();
    syncAllControlsUI();
  });

  // Locks & Stage Interactions
  dom.lockBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLock(btn.dataset.lockTarget);
      e.currentTarget.blur();
    });
  });

  dom.stage.addEventListener('click', (e) => {
    if (!state.prefs.tapStageEnabled && !state.mirrorMode) return;
    if (e.target.closest('button')) return;
    if (AudioEngine) AudioEngine.ensureContext();
    primeSpeech();
    drawShift({ fromTimer: false });
  });

  dom.undoBtn.addEventListener('click', (e) => {
    undoDraw();
    e.currentTarget.blur();
  });

  dom.saveComboBtn.addEventListener('click', (e) => {
    toggleSaveCurrentCombo();
    e.currentTarget.blur();
  });

  dom.drawBtn.addEventListener('click', (e) => {
    if (AudioEngine) AudioEngine.ensureContext();
    primeSpeech();
    drawShift({ fromTimer: false });
    e.currentTarget.blur();
  });

  // Welcome Gate Listeners
  dom.welcomePathCards.forEach((card) => {
    card.addEventListener('click', () => {
      state.welcomeChoice = card.dataset.welcomePath;
      dom.welcomePathCards.forEach((c) => {
        const selected = c === card;
        c.classList.toggle('is-selected', selected);
        c.setAttribute('aria-checked', String(selected));
      });
    });
  });

  dom.welcomeEnterBtn.addEventListener('click', () => enterFromWelcome());

  if (dom.welcomeFusionQuickBtn) {
    dom.welcomeFusionQuickBtn.addEventListener('click', () => {
      if (AudioEngine) AudioEngine.ensureContext();
      state.welcomed = true;
      dom.appShell.dataset.welcome = 'closed';
      setDepth('trio');
      setMode('fusion');
      savePrefs();
      if (dom.welcomeAmbienceCheck && dom.welcomeAmbienceCheck.checked) {
        setSoundtrackEnabled(true);
      }
      if (AudioEngine) {
        const [primaryEl] = getActiveElementNames();
        AudioEngine.playElementChime(primaryEl, 0.72);
      }
    });
  }

  if (dom.welcomeEvolveQuickBtn) {
    dom.welcomeEvolveQuickBtn.addEventListener('click', () => {
      if (AudioEngine) AudioEngine.ensureContext();
      state.welcomed = true;
      dom.appShell.dataset.welcome = 'closed';
      setDepth('trio');
      setMode('single');
      state.prefs.evolveMode = true;
      state.bags.evolveSlots = [];
      syncAllControlsUI();
      savePrefs();
      if (dom.welcomeAmbienceCheck && dom.welcomeAmbienceCheck.checked) {
        setSoundtrackEnabled(true);
      }
      if (AudioEngine) {
        const [primaryEl] = getActiveElementNames();
        AudioEngine.playElementChime(primaryEl, 0.72);
      }
    });
  }

  // Session Complete Overlay Listeners
  dom.completeExportBtn.addEventListener('click', () => exportPromptCardPng());
  dom.completeAgainBtn.addEventListener('click', () => {
    dom.completeOverlay.hidden = true;
    startElementalArc();
  });
  dom.completeFusionBtn.addEventListener('click', () => {
    dom.completeOverlay.hidden = true;
    setMode('fusion');
  });

  // Safe Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape') {
      if (!dom.feelPeekBackdrop.hidden) {
        closeFeelPeek();
        return;
      }
      if (!dom.studioDrawer.hidden) {
        closeStudioDrawer();
        return;
      }
      closeAllPopovers();
      if (state.mirrorMode) setMirrorMode(false);
      return;
    }

    if (dom.appShell.dataset.welcome === 'open') return;
    if (!dom.studioDrawer.hidden || !dom.feelPeekBackdrop.hidden || !dom.completeOverlay.hidden) return;

    const activeEl = document.activeElement;
    const tag = activeEl?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.code === 'Space' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
      if ((tag === 'BUTTON' || tag === 'A') && activeEl !== dom.drawBtn) return;
      e.preventDefault();
      dom.drawBtn.classList.add('is-pressed');
      if (AudioEngine) AudioEngine.ensureContext();
      primeSpeech();
      drawShift({ fromTimer: false });
    } else if (e.code === 'KeyZ' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
      undoDraw();
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') dom.drawBtn.classList.remove('is-pressed');
  });

  window.addEventListener('blur', () => {
    dom.drawBtn.classList.remove('is-pressed');
  });

  // --------------------------------------------------------------------------
  // 19. Mandatory Exit Cutoff (Fleur de Dance Standard)
  // --------------------------------------------------------------------------
  function stopAllMediaAndTimers() {
    cancelSpeech();
    setTimerRunning(false);
    stopParticles();
    state.soundtrackEnabled = false;
    if (AudioEngine && typeof AudioEngine.stopAllAudio === 'function') {
      AudioEngine.stopAllAudio();
    }
    syncAllControlsUI();
    if (wakeLockSentinel) {
      try {
        wakeLockSentinel.release().catch(() => {});
      } catch (_) {}
      wakeLockSentinel = null;
    }
  }

  window.addEventListener('pagehide', stopAllMediaAndTimers);
  window.addEventListener('beforeunload', stopAllMediaAndTimers);
  window.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'fddStopAudio') {
      stopAllMediaAndTimers();
    }
  });

  // --------------------------------------------------------------------------
  // 20. PWA Service Worker Registration
  // --------------------------------------------------------------------------
  if (
    'serviceWorker' in navigator &&
    (location.protocol === 'https:' ||
      location.hostname === 'localhost' ||
      location.hostname === '127.0.0.1')
  ) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // --------------------------------------------------------------------------
  // 21. Initialization
  // --------------------------------------------------------------------------
  function init() {
    try {
      if (window.self !== window.top) {
        dom.appShell.dataset.embedded = 'true';
      }
    } catch (_) {
      dom.appShell.dataset.embedded = 'true';
    }

    dom.appShell.dataset.depth = state.depth;
    dom.appShell.dataset.welcome = state.welcomed ? 'closed' : 'open';

    // Sync welcome selection highlight with initial depth
    dom.welcomePathCards.forEach((c) => {
      const selected = c.dataset.welcomePath === state.welcomeChoice;
      c.classList.toggle('is-selected', selected);
      c.setAttribute('aria-checked', String(selected));
    });

    if (AudioEngine) {
      AudioEngine.setChimeEnabled(state.audioEnabled);
      AudioEngine.setCustomBpm(null);
      AudioEngine.setSoundtrackVolume(state.soundtrackVolume);
    }

    // Optional URL element lock for visual inspection (?element=Fire)
    const forcedElIdx = urlElementParam
      ? PROMPT_DB.elements.findIndex(
          (e) => e.name.toLowerCase() === urlElementParam.toLowerCase()
        )
      : -1;

    state.current.element = forcedElIdx >= 0 ? forcedElIdx : dealFromBag('elements');
    state.current.elementCueIdx = nextElementCueIdx(state.current.element);
    state.current.elementUpper = state.current.element;
    state.current.elementUpperCueIdx = state.current.elementCueIdx;
    state.current.elementLower = dealFromBag('elements', [], {
      forbidIndices: [state.current.elementUpper]
    });
    state.current.elementLowerCueIdx = nextElementCueIdx(state.current.elementLower);
    state.current.bodyCenter = dealFromBag('bodyCenters');
    state.current.dynamic = dealFromBag('dynamics');
    state.current.dynamicCueIdx = nextDynamicCueIdx(state.current.dynamic);
    state.current.wildcard = dealFromBag('wildcards');
    state.current.connection = dealFromBag('connections');

    syncAllControlsUI();
    renderMovementGuide();
    renderSavedCombosList();
    renderFilterPanel();
    renderCards([]);
    renderTimerVisuals();
    initParticles();
  }

  init();
})();
