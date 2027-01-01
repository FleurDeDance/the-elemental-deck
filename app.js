/* ==========================================================================
   The Elemental Deck — Main Application Engine (app.js)
   All Studio Controls directly on the page (Studio Strip + Saved Combos + Deck Filter)
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'elemental-deck-studio-prefs-v2';
  const SAVED_COMBOS_KEY = 'elemental-deck-saved-combos-v1';
  const AudioEngine = window.ElementalAudio;

  // --------------------------------------------------------------------------
  // 1. Embedded Prompt Database
  // --------------------------------------------------------------------------
  const PROMPT_DB = {
    elements: [
      {
        name: 'Earth',
        color: '#c86d44',
        cue: 'Heavy • Grounded • Bound',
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
          'Sink slowly into a deep plie or weighted floor lunge with steady downward pressure.',
          'Drag a foot, hip, or palm through space as though pushing heavy sand.',
          'Partner / Contact: Root into a shared counterbalance or lean steady weight into your partner.'
        ]
      },
      {
        name: 'Water',
        color: '#2b7a8c',
        cue: 'Flowing • Continuous • Curved',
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
        color: '#d94e36',
        cue: 'Sudden • Sharp • Explosive',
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
        color: '#8db9d1',
        cue: 'Light • Buoyant • Suspended',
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
        color: '#7a68a6',
        cue: 'Expansive • Still • Perimeter',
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
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12 C18 9, 46 15, 60 12"/></svg>`,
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
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18 L18 18 L24 4 L30 18 L44 18 L50 5 L56 18 L60 18"/></svg>`,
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
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 4 C14 4, 24 17, 60 19"/></svg>`,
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
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 19 C36 18, 48 14, 60 4"/></svg>`,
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
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 19 C16 6, 48 6, 60 19"/><circle cx="32" cy="8.5" r="2.5" fill="currentColor" stroke="none"/></svg>`,
        examples: [
          'Rise onto releve or lift a limb and hang weightlessly at the peak before falling.',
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
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 16 Q11 5 18 16 T32 16 T46 16 T60 16"/></svg>`,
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
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="12" x2="24" y2="12" opacity="0.45"/><circle cx="32" cy="12" r="4" fill="currentColor" stroke="none"/><line x1="40" y1="12" x2="58" y2="12" opacity="0.45"/></svg>`,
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
        curveSvg: `<svg viewBox="0 0 64 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 16 C22 16, 42 8, 60 8"/></svg>`,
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
    Earth: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round">
      <polygon points="16,22 84,22 50,82"/>
      <line x1="28" y1="62" x2="72" y2="62"/>
    </svg>`,
    Water: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round">
      <path d="M12 36 C24 24, 38 24, 50 36 C62 48, 76 48, 88 36"/>
      <path d="M12 56 C24 44, 38 44, 50 56 C62 68, 76 68, 88 56"/>
      <path d="M18 76 C30 66, 42 66, 50 74 C58 82, 70 82, 82 74"/>
    </svg>`,
    Fire: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round">
      <polygon points="50,14 86,80 14,80"/>
      <polygon points="50,38 69,72 31,72"/>
    </svg>`,
    Air: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round">
      <polygon points="50,18 84,78 16,78"/>
      <line x1="24" y1="42" x2="76" y2="42"/>
    </svg>`,
    Aether: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3">
      <circle cx="50" cy="50" r="36"/>
      <circle cx="50" cy="50" r="21" stroke-dasharray="6 6"/>
      <circle cx="50" cy="50" r="5" fill="currentColor"/>
    </svg>`
  };

  // --------------------------------------------------------------------------
  // 2. Persistence & State
  // --------------------------------------------------------------------------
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

  const MODE_GUIDE_COPY = {
    single: {
      badge: 'SINGLE MODE • WHOLE-BODY',
      title: 'Embody One Element, One Body Center & One Dynamic',
      objective:
        '<strong>🎯 Objective:</strong> Let the <strong>Element</strong> set your texture, initiate movement from the <strong>Body Center</strong>, and ride the <strong>Dynamic</strong> timing. Lock any card you love, or tap <strong>DRAW / SHIFT</strong> (Space) for a fresh spark.'
    },
    fusion: {
      badge: 'FUSION MODE • UPPER / LOWER SPLIT',
      title: 'Dance Two Opposing Elements Across Upper & Lower Body',
      objective:
        '<strong>🎯 Objective:</strong> Hold two contrasting energies at once (e.g., light Air above grounded Earth). Use the lock icons to keep one half steady while shifting the other.'
    },
    partner: {
      badge: 'PARTNER MODE • OPPOSING ENERGIES',
      title: 'Converse Through Contrasting Elements & Shared Connection',
      objective:
        '<strong>🎯 Objective:</strong> Partner A &amp; Partner B embody opposing Elements while honoring the shared <strong>Connection</strong> cue—feel how contrast creates effortless musical conversation.'
    },
    arc: {
      badge: '5-MIN WARM-UP ARC • GUIDED FLOW',
      title: 'Journey Earth → Water → Fire → Air → Aether (60s Each)',
      objective:
        '<strong>🎯 Objective:</strong> Stay in continuous motion for 5 minutes—each Element lasts 60 seconds while your Body Center and Dynamic refresh every 20 seconds automatically.'
    }
  };

  const state = {
    mode: 'single', // 'single' | 'fusion' | 'partner'
    guideVisible: savedPrefs.guideVisible ?? true,
    moreOptionsOpen: false,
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
      tapStageEnabled: savedPrefs.tapStageEnabled ?? true,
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

    tapTimestamps: []
  };

  function savePrefs() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          audioEnabled: state.audioEnabled,
          soundtrackVolume: state.soundtrackVolume,
          bpm: state.bpm,
          guideVisible: state.guideVisible,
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
      // Ignore storage errors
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
    deckTop: document.getElementById('deckTop'),
    stage: document.getElementById('stage'),

    modeSingleBtn: document.getElementById('modeSingleBtn'),
    modeFusionBtn: document.getElementById('modeFusionBtn'),
    modePartnerBtn: document.getElementById('modePartnerBtn'),
    timerToggleBtn: document.getElementById('timerToggleBtn'),
    timerStateText: document.getElementById('timerStateText'),
    wildcardToggleBtn: document.getElementById('wildcardToggleBtn'),
    wildcardStateText: document.getElementById('wildcardStateText'),
    resetBtn: document.getElementById('resetBtn'),
    mirrorToggleBtn: document.getElementById('mirrorToggleBtn'),

    // Direct On-Page Studio Strip Controls
    soundtrackToggleBtn: document.getElementById('soundtrackToggleBtn'),
    soundtrackVolumeSlider: document.getElementById('soundtrackVolumeSlider'),
    soundtrackVolumeValue: document.getElementById('soundtrackVolumeValue'),
    evolveToggleBtn: document.getElementById('evolveToggleBtn'),
    voiceToggleBtn: document.getElementById('voiceToggleBtn'),
    warningToggleBtn: document.getElementById('warningToggleBtn'),
    tapStageToggleBtn: document.getElementById('tapStageToggleBtn'),
    connectionLensToggleBtn: document.getElementById('connectionLensToggleBtn'),
    wildcardScopeBtn: document.getElementById('wildcardScopeBtn'),
    wildcardScopeLabel: document.getElementById('wildcardScopeLabel'),
    startArcBtn: document.getElementById('startArcBtn'),
    jumpSavedBtn: document.getElementById('jumpSavedBtn'),
    jumpFilterBtn: document.getElementById('jumpFilterBtn'),
    jumpExamplesBtn: document.getElementById('jumpExamplesBtn'),
    jumpGuideBtn: document.getElementById('jumpGuideBtn'),
    guideToggleBtn: document.getElementById('guideToggleBtn'),
    modeGuideCard: document.getElementById('modeGuideCard'),
    modeGuideBadge: document.getElementById('modeGuideBadge'),
    modeGuideTitle: document.getElementById('modeGuideTitle'),
    modeGuideObjective: document.getElementById('modeGuideObjective'),
    guideExamplesBtn: document.getElementById('guideExamplesBtn'),
    guideHideBtn: document.getElementById('guideHideBtn'),
    moreOptionsBtn: document.getElementById('moreOptionsBtn'),
    moreOptionsBadge: document.getElementById('moreOptionsBadge'),
    moreOptionsArrow: document.getElementById('moreOptionsArrow'),
    studioOptionsDrawer: document.getElementById('studioOptionsDrawer'),
    stripVolWrap: document.getElementById('stripVolWrap'),
    savedCountBadge: document.getElementById('savedCountBadge'),
    excludedCountBadge: document.getElementById('excludedCountBadge'),

    // Below-the-fold On-Page Customization & Guide Panels
    movementGuideSection: document.getElementById('movementGuideSection'),
    elementsGallery: document.getElementById('elementsGallery'),
    dynamicsGallery: document.getElementById('dynamicsGallery'),
    guideSection: document.getElementById('guideSection'),
    savedSection: document.getElementById('savedSection'),
    filterSection: document.getElementById('filterSection'),
    backToStageBtn: document.getElementById('backToStageBtn'),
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

    // Timer Bar
    timerBar: document.getElementById('timerBar'),
    durationBtns: Array.from(document.querySelectorAll('.dur-btn')),
    tapBpmBtn: document.getElementById('tapBpmBtn'),
    bpmValueLabel: document.getElementById('bpmValueLabel'),
    arcStatusPill: document.getElementById('arcStatusPill'),
    arcDots: document.getElementById('arcDots'),
    arcStepLabel: document.getElementById('arcStepLabel'),
    timerRingFill: document.getElementById('timerRingFill'),
    timerCountdown: document.getElementById('timerCountdown'),
    timerProgressBar: document.getElementById('timerProgressBar'),
    audioToggleBtn: document.getElementById('audioToggleBtn'),
    audioStateLabel: document.getElementById('audioStateLabel'),
    playPauseBtn: document.getElementById('playPauseBtn'),
    playPauseLabel: document.getElementById('playPauseLabel'),

    // Cards
    singleElementSlot: document.getElementById('singleElementSlot'),
    singleWatermark: document.getElementById('singleWatermark'),
    singleElementName: document.getElementById('singleElementName'),
    singleElementCue: document.getElementById('singleElementCue'),
    singleElementImagery: document.getElementById('singleElementImagery'),

    fusionSplit: document.getElementById('fusionSplit'),
    upperElementSlot: document.getElementById('upperElementSlot'),
    upperSlotKicker: document.getElementById('upperSlotKicker'),
    upperLockBtn: document.getElementById('upperLockBtn'),
    upperWatermark: document.getElementById('upperWatermark'),
    upperElementName: document.getElementById('upperElementName'),
    upperElementCue: document.getElementById('upperElementCue'),
    upperElementImagery: document.getElementById('upperElementImagery'),

    lowerElementSlot: document.getElementById('lowerElementSlot'),
    lowerSlotKicker: document.getElementById('lowerSlotKicker'),
    lowerLockBtn: document.getElementById('lowerLockBtn'),
    lowerWatermark: document.getElementById('lowerWatermark'),
    lowerElementName: document.getElementById('lowerElementName'),
    lowerElementCue: document.getElementById('lowerElementCue'),
    lowerElementImagery: document.getElementById('lowerElementImagery'),

    connectionBridge: document.getElementById('connectionBridge'),
    connectionValue: document.getElementById('connectionValue'),

    bodyCenterCard: document.getElementById('bodyCenterCard'),
    bodyCenterValue: document.getElementById('bodyCenterValue'),
    bodyCenterCue: document.getElementById('bodyCenterCue'),

    dynamicCard: document.getElementById('dynamicCard'),
    dynamicValue: document.getElementById('dynamicValue'),
    dynamicCue: document.getElementById('dynamicCue'),

    wildcardCard: document.getElementById('wildcardCard'),
    wildcardValue: document.getElementById('wildcardValue'),

    lockBtns: Array.from(document.querySelectorAll('.lock-btn')),
    undoBtn: document.getElementById('undoBtn'),
    drawBtn: document.getElementById('drawBtn'),
    drawBtnLabel: document.getElementById('drawBtnLabel'),
    evolveBadge: document.getElementById('evolveBadge'),
    saveComboBtn: document.getElementById('saveComboBtn')
  };

  const RING_CIRCUMFERENCE = 2 * Math.PI * 16;

  // --------------------------------------------------------------------------
  // 4. Shuffle & Deal Deck Bags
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

  function scrollToSection(el) {
    if (!el) return;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY);
    window.scrollTo({ top, behavior: 'smooth' });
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

      // If partner-only wildcards are all muted, fall back to active solo wildcards first
      if (indices.length === 0 && preferPartnerOnly) {
        PROMPT_DB.wildcards.forEach((wc, idx) => {
          if (!excludedSet.has(wc.text) && wc.scope === 'solo') indices.push(idx);
        });
      }

      // Final fallback respects Solo vs Partner scope (never leaks partner wildcards into Solo)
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
        if (swapPos > 0) {
          [bag[0], bag[swapPos]] = [bag[swapPos], bag[0]];
        }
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
    const el = PROMPT_DB.elements[elIndex];
    return dealCueIndex(`el:${elIndex}`, el.imagery.length, avoidIdx);
  }

  function nextDynamicCueIdx(dynIndex, avoidIdx = null) {
    const dyn = PROMPT_DB.dynamics[dynIndex];
    return dealCueIndex(`dyn:${dynIndex}`, dyn.cues.length, avoidIdx);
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
  // 5. Web Speech API — Voice Callouts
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
          utterance.rate = 0.96;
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

    if (mutated.has('bodyCenter')) {
      parts.push(PROMPT_DB.bodyCenters[state.current.bodyCenter].replace(' / ', ' and '));
    }

    if (mutated.has('dynamic')) {
      parts.push(PROMPT_DB.dynamics[state.current.dynamic].name.replace(' / ', ' and '));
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
  // 6. Screen Wake Lock
  // --------------------------------------------------------------------------
  let wakeLockSentinel = null;
  let wakeLockBlocked = false;

  async function syncWakeLock() {
    if (!('wakeLock' in navigator) || wakeLockBlocked) return;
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
    }
  });

  // --------------------------------------------------------------------------
  // 7. Rendering Helpers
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

  function applySlotElement(slotEl, watermarkEl, nameEl, cueEl, imageryEl, elementIndex, imageryCueIdx = 0) {
    const el = PROMPT_DB.elements[elementIndex];
    const rgb = hexToRgbString(el.color);

    slotEl.style.setProperty('--slot-color', el.color);
    slotEl.style.setProperty('--slot-rgb', rgb);
    if (el.art) {
      slotEl.style.setProperty('--slot-art', `url('${el.art}')`);
      slotEl.classList.add('has-art');
    } else {
      slotEl.style.removeProperty('--slot-art');
      slotEl.classList.remove('has-art');
    }

    nameEl.textContent = el.name;
    cueEl.textContent = el.cue;
    imageryEl.textContent = el.imagery[imageryCueIdx % el.imagery.length];
    watermarkEl.innerHTML = ELEMENT_SVGS[el.name] || '';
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

  function renderCards(mutatedKeys = []) {
    const mutated = new Set(mutatedKeys);

    if (state.mode === 'single') {
      dom.singleElementSlot.hidden = false;
      dom.fusionSplit.hidden = true;
      dom.connectionBridge.hidden = true;

      applySlotElement(
        dom.singleElementSlot,
        dom.singleWatermark,
        dom.singleElementName,
        dom.singleElementCue,
        dom.singleElementImagery,
        state.current.element,
        state.current.elementCueIdx
      );
      if (mutated.has('element')) {
        triggerMutationPulse(dom.singleElementSlot);
      }
    } else {
      const isPartner = state.mode === 'partner';
      const firstKicker = isPartner ? 'Partner A' : 'Upper Body';
      const secondKicker = isPartner ? 'Partner B' : 'Lower Body';

      dom.singleElementSlot.hidden = true;
      dom.fusionSplit.hidden = false;
      dom.connectionBridge.hidden = !isConnectionVisible();

      dom.upperSlotKicker.textContent = firstKicker;
      dom.upperLockBtn.setAttribute('aria-label', `Lock ${firstKicker} Element`);
      dom.upperLockBtn.setAttribute('title', `Lock / Unlock ${firstKicker} Element`);

      dom.lowerSlotKicker.textContent = secondKicker;
      dom.lowerLockBtn.setAttribute('aria-label', `Lock ${secondKicker} Element`);
      dom.lowerLockBtn.setAttribute('title', `Lock / Unlock ${secondKicker} Element`);

      applySlotElement(
        dom.upperElementSlot,
        dom.upperWatermark,
        dom.upperElementName,
        dom.upperElementCue,
        dom.upperElementImagery,
        state.current.elementUpper,
        state.current.elementUpperCueIdx
      );
      applySlotElement(
        dom.lowerElementSlot,
        dom.lowerWatermark,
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

    const activeCenter = PROMPT_DB.bodyCenters[state.current.bodyCenter];
    dom.bodyCenterValue.textContent = activeCenter;
    if (dom.bodyCenterCue) {
      dom.bodyCenterCue.textContent = PROMPT_DB.bodyCenterCues[activeCenter] || '';
    }
    if (mutated.has('bodyCenter')) triggerMutationPulse(dom.bodyCenterCard);

    const activeDyn = PROMPT_DB.dynamics[state.current.dynamic];
    dom.dynamicValue.textContent = activeDyn.name;
    if (dom.dynamicCue) {
      dom.dynamicCue.textContent = activeDyn.cues[state.current.dynamicCueIdx % activeDyn.cues.length];
    }
    if (mutated.has('dynamic')) triggerMutationPulse(dom.dynamicCard);

    dom.wildcardCard.hidden = !state.wildcardEnabled;
    dom.wildcardValue.textContent = PROMPT_DB.wildcards[state.current.wildcard].text;
    if (state.wildcardEnabled && mutated.has('wildcard')) {
      triggerMutationPulse(dom.wildcardCard);
    }

    updateGlobalThemeColors();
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
      if (container) {
        container.classList.toggle('is-locked', locked);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 8. Undo History & Saved Favorite Combos
  // --------------------------------------------------------------------------
  function getCurrentComboSignature() {
    const elPart =
      state.mode === 'single'
        ? `S:${state.current.element}`
        : `${state.mode === 'partner' ? 'P' : 'F'}:${state.current.elementUpper}-${state.current.elementLower}`;
    const connPart = isConnectionVisible() ? `|C:${state.current.connection}` : '';
    const wcPart = state.wildcardEnabled ? `|W:${state.current.wildcard}` : '';
    return `${elPart}|B:${state.current.bodyCenter}|D:${state.current.dynamic}${connPart}${wcPart}`;
  }

  function pushHistorySnapshot() {
    state.history.push({
      mode: state.mode,
      wildcardEnabled: state.wildcardEnabled,
      current: { ...state.current }
    });
    if (state.history.length > 15) {
      state.history.shift();
    }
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
      syncModeButtonsUI();
    }
    if (prev.wildcardEnabled !== state.wildcardEnabled) {
      state.wildcardEnabled = prev.wildcardEnabled;
      dom.appShell.dataset.wildcard = state.wildcardEnabled ? 'on' : 'off';
      dom.wildcardToggleBtn.setAttribute('aria-pressed', String(state.wildcardEnabled));
      dom.wildcardStateText.textContent = state.wildcardEnabled ? 'On' : 'Off';
    }

    const keys =
      state.mode === 'single'
        ? ['element', 'bodyCenter', 'dynamic']
        : ['elementUpper', 'elementLower', 'bodyCenter', 'dynamic'];
    if (isConnectionVisible()) keys.push('connection');
    if (state.wildcardEnabled) keys.push('wildcard');

    renderCards(keys);
    if (state.timerEnabled && !state.arc.active) {
      resetTimerInterval();
    }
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

      const subParts = [
        PROMPT_DB.bodyCenters[state.current.bodyCenter],
        PROMPT_DB.dynamics[state.current.dynamic].name
      ];
      if (isConnectionVisible()) {
        subParts.push(PROMPT_DB.connections[state.current.connection]);
      }
      if (state.wildcardEnabled) {
        subParts.push(PROMPT_DB.wildcards[state.current.wildcard].text);
      }

      state.savedCombos.unshift({
        sig,
        mode: state.mode,
        wildcardEnabled: state.wildcardEnabled,
        connectionVisible: isConnectionVisible(),
        current: { ...state.current },
        title: state.mode === 'partner' ? `Partner: ${title}` : state.mode === 'fusion' ? `Fusion: ${title}` : title,
        subtitle: subParts.join(' • ')
      });
      if (state.savedCombos.length > 30) {
        state.savedCombos.pop();
      }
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
    state.mode = combo.mode;
    dom.appShell.dataset.mode = combo.mode;
    syncModeButtonsUI();

    if (combo.mode === 'partner') {
      const savedHadConnection =
        combo.connectionVisible !== undefined
          ? Boolean(combo.connectionVisible)
          : String(combo.sig || '').includes('|C:');
      if (state.prefs.partnerConnectionEnabled !== savedHadConnection) {
        state.prefs.partnerConnectionEnabled = savedHadConnection;
        savePrefs();
        renderStudioStripUI();
      }
    }

    state.wildcardEnabled = Boolean(combo.wildcardEnabled);
    dom.appShell.dataset.wildcard = state.wildcardEnabled ? 'on' : 'off';
    dom.wildcardToggleBtn.setAttribute('aria-pressed', String(state.wildcardEnabled));
    dom.wildcardStateText.textContent = state.wildcardEnabled ? 'On' : 'Off';

    state.current = { ...state.current, ...combo.current };
    renderCards(['element', 'elementUpper', 'elementLower', 'connection', 'bodyCenter', 'dynamic', 'wildcard']);
    if (state.timerEnabled && !state.arc.active) {
      resetTimerInterval();
    }
    scrollToSection(dom.deckTop);
  }

  function renderHistoryAndStarUI() {
    dom.undoBtn.disabled = state.history.length === 0;
    const isSaved = state.savedCombos.some((c) => c.sig === getCurrentComboSignature());
    dom.saveComboBtn.setAttribute('aria-pressed', String(isSaved));
    dom.saveComboBtn.setAttribute('aria-label', isSaved ? 'Remove bookmarked combo' : 'Save favorite combo');
    dom.savedCountBadge.textContent = String(state.savedCombos.length);
  }

  function renderSavedCombosList() {
    if (state.savedCombos.length === 0) {
      dom.savedCombosList.innerHTML =
        '<div class="saved-empty">No saved combos yet. Tap ★ beside DRAW / SHIFT anytime a movement combo sparks an idea.</div>';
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
      delBtn.setAttribute('aria-label', `Delete saved combo ${combo.title}`);
      delBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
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
  // 9. Prompt Exclusions / Deck Filter (Directly On Page)
  // --------------------------------------------------------------------------
  function getTotalExcludedCount() {
    return Object.values(state.excluded).reduce((sum, set) => sum + set.size, 0);
  }

  function renderFilterPanel() {
    const groups = [
      { key: 'bodyCenters', title: 'Body Centers', minActive: 1, items: PROMPT_DB.bodyCenters },
      { key: 'dynamics', title: 'Dynamics / Time', minActive: 1, items: PROMPT_DB.dynamics.map((d) => d.name) },
      { key: 'wildcards', title: 'Wildcards', minActive: 1, items: PROMPT_DB.wildcards.map((w) => w.text) },
      { key: 'connections', title: 'Partner Connections', minActive: 1, items: PROMPT_DB.connections },
      { key: 'elements', title: 'Elements (min 2)', minActive: 2, items: PROMPT_DB.elements.map((e) => e.name) }
    ];

    dom.filterSections.innerHTML = '';

    groups.forEach((group) => {
      const section = document.createElement('div');
      const heading = document.createElement('h3');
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
              const scopeActiveRemaining = scopeItems.filter((w) => !set.has(w.text)).length;
              if (scopeActiveRemaining <= 1) return;
            } else {
              const activeRemaining = group.items.length - set.size;
              if (activeRemaining <= group.minActive) return;
            }
            set.add(label);
          }
          clearAllBags();
          savePrefs();
          renderFilterPanel();
          ensureCurrentNotExcluded();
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
      state.current.elementUpper = dealFromBag('elements', [], {
        forbidIndices: [state.current.elementLower]
      });
      state.current.elementUpperCueIdx = nextElementCueIdx(state.current.elementUpper);
      mutated.push('elementUpper');
    }
    if (state.excluded.elements.has(PROMPT_DB.elements[state.current.elementLower].name)) {
      state.current.elementLower = dealFromBag('elements', [], {
        forbidIndices: [state.current.elementUpper]
      });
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
      state.current.wildcard = dealFromBag('wildcards', [], {
        preferPartnerOnly: state.mode === 'partner'
      });
      mutated.push('wildcard');
    }
    if (state.excluded.connections.has(PROMPT_DB.connections[state.current.connection])) {
      state.current.connection = dealFromBag('connections');
      mutated.push('connection');
    }
    if (mutated.length > 0) {
      renderCards(mutated);
    }
  }

  // --------------------------------------------------------------------------
  // 9b. Visual Elements & Dynamics Movement Quality Guide Renderer
  // --------------------------------------------------------------------------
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
        artWrap.innerHTML = `<img src="${el.art}" alt="${el.name} elemental imagery" loading="lazy" /><span class="el-guide-art-badge">${el.name}</span>`;

        const body = document.createElement('div');
        body.className = 'el-guide-body';

        const cue = document.createElement('div');
        cue.className = 'el-guide-cue';
        cue.textContent = `${el.cue} · ${el.imagery.length} rotating cues`;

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
        loadBtn.textContent = `Practice ${el.name} ↑`;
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
          } else if (state.current.elementLower === idx && state.locks.elementLower) {
            state.current.elementLowerCueIdx = nextElementCueIdx(idx, state.current.elementLowerCueIdx);
            renderCards(['elementLower']);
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
          scrollToSection(dom.deckTop);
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
        cue.textContent = `${dyn.cues[0]} (${dyn.cues.length} rotating cues)`;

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
        loadBtn.textContent = `Try ${dyn.name} ↑`;
        loadBtn.addEventListener('click', () => {
          pushHistorySnapshot();
          const avoid = state.current.dynamic === idx ? state.current.dynamicCueIdx : null;
          state.current.dynamic = idx;
          state.current.dynamicCueIdx = nextDynamicCueIdx(idx, avoid);
          renderCards(['dynamic']);
          scrollToSection(dom.deckTop);
        });
        foot.appendChild(loadBtn);

        card.append(top, cue, ul, foot);
        dom.dynamicsGallery.appendChild(card);
      });
    }
  }

  // --------------------------------------------------------------------------
  // 10. Deck Drawing, Evolve Mode & 5-Min Warm-Up Arc
  // --------------------------------------------------------------------------
  let allLockedToastTimer = null;

  function showAllLockedFeedback() {
    const activeLockedContainers = [];
    if (state.mode === 'single') {
      activeLockedContainers.push(dom.singleElementSlot);
    } else {
      activeLockedContainers.push(dom.upperElementSlot, dom.lowerElementSlot);
    }
    if (isConnectionVisible()) activeLockedContainers.push(dom.connectionBridge);
    activeLockedContainers.push(dom.bodyCenterCard, dom.dynamicCard);
    if (state.wildcardEnabled) activeLockedContainers.push(dom.wildcardCard);

    activeLockedContainers.forEach(triggerLockedNudge);

    dom.drawBtnLabel.textContent = 'ALL CARDS LOCKED';
    clearTimeout(allLockedToastTimer);
    allLockedToastTimer = setTimeout(() => {
      dom.drawBtnLabel.textContent = 'DRAW / SHIFT';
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
    if (!state.locks.bodyCenter) slots.push('bodyCenter');
    if (!state.locks.dynamic) slots.push('dynamic');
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
    dom.drawBtnLabel.textContent = 'DRAW / SHIFT';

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
    } else if (state.prefs.evolveMode) {
      let candidates = unlockedSlots.slice();
      const eligibleEls = getEligibleIndices('elements');
      if (state.mode !== 'single' && eligibleEls.length <= 2) {
        const upperUnlocked = candidates.includes('elementUpper');
        const lowerUnlocked = candidates.includes('elementLower');
        // If only 1 dual slot is unlocked with only 2 elements, it cannot change without duplicating the locked half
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
      announceChangedPrompts(slotsToMutate, { afterChime: false });
      if (state.timerEnabled && !state.arc.active) {
        resetTimerInterval();
      }
    }

    return true;
  }

  // --------------------------------------------------------------------------
  // 11. 5-Minute Elemental Warm-Up Arc
  // --------------------------------------------------------------------------
  function renderArcStatus() {
    dom.appShell.dataset.arc = state.arc.active ? 'on' : 'off';
    dom.arcStatusPill.hidden = !state.arc.active;
    dom.startArcBtn.classList.toggle('is-active', state.arc.active);
    dom.startArcBtn.setAttribute('aria-pressed', String(state.arc.active));
    if (dom.mirrorArcLabel) {
      dom.mirrorArcLabel.hidden = !state.arc.active;
    }
    renderModeGuide();
    if (!state.arc.active) return;

    const el = PROMPT_DB.elements[state.arc.elementIndex];
    const stepText = `${el.name} ${state.arc.elementIndex + 1}/5`;
    dom.arcStepLabel.textContent = stepText;
    if (dom.mirrorArcLabel) {
      dom.mirrorArcLabel.textContent = stepText;
    }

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
    dom.drawBtnLabel.textContent = 'DRAW / SHIFT';

    if (state.mode !== 'single') {
      state.mode = 'single';
      dom.appShell.dataset.mode = 'single';
      syncModeButtonsUI();
    }
    state.locks.element = false;

    state.arc.active = true;
    state.arc.elementIndex = 0;
    state.arc.subStep = 0;

    state.current.element = 0;
    state.current.elementCueIdx = nextElementCueIdx(0);
    const mutated = ['element'];

    if (!state.locks.bodyCenter) {
      state.current.bodyCenter = dealFromBag('bodyCenters', [state.current.bodyCenter]);
      mutated.push('bodyCenter');
    }
    if (!state.locks.dynamic) {
      state.current.dynamic = dealFromBag('dynamics', [state.current.dynamic]);
      state.current.dynamicCueIdx = nextDynamicCueIdx(state.current.dynamic);
      mutated.push('dynamic');
    }
    if (state.wildcardEnabled && !state.locks.wildcard) {
      state.current.wildcard = dealFromBag('wildcards', [state.current.wildcard]);
      mutated.push('wildcard');
    }

    state.durationMode = 'arc';
    state.tapTimestamps = [];
    dom.durationBtns.forEach((btn) => {
      const active = btn.dataset.duration === 'arc';
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    dom.tapBpmBtn.hidden = true;

    if (!state.timerEnabled) {
      state.timerEnabled = true;
      dom.appShell.dataset.timer = 'on';
      dom.timerToggleBtn.setAttribute('aria-pressed', 'true');
      dom.timerStateText.textContent = 'On';
      dom.timerBar.hidden = false;
      dom.mirrorTimerPill.hidden = !state.mirrorMode;
    }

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
      const subSlots = state.wildcardEnabled
        ? ['bodyCenter', 'dynamic', 'wildcard']
        : ['bodyCenter', 'dynamic'];
      drawShift({ fromTimer: true, forceSlots: subSlots });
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
      dom.drawBtnLabel.textContent = 'WARM-UP COMPLETE';
      clearTimeout(allLockedToastTimer);
      allLockedToastTimer = setTimeout(() => {
        dom.drawBtnLabel.textContent = 'DRAW / SHIFT';
      }, 2800);
      return false;
    }

    pushHistorySnapshot();
    state.locks.element = false;
    state.current.element = state.arc.elementIndex;
    state.current.elementCueIdx = nextElementCueIdx(state.current.element);
    const mutated = ['element'];
    if (!state.locks.bodyCenter) {
      state.current.bodyCenter = dealFromBag('bodyCenters', [state.current.bodyCenter]);
      mutated.push('bodyCenter');
    }
    if (!state.locks.dynamic) {
      state.current.dynamic = dealFromBag('dynamics', [state.current.dynamic]);
      state.current.dynamicCueIdx = nextDynamicCueIdx(state.current.dynamic);
      mutated.push('dynamic');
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
  // 12. Mode, Wildcard, Studio Strip & Reset Controls
  // --------------------------------------------------------------------------
  function syncModeButtonsUI() {
    dom.modeSingleBtn.classList.toggle('is-active', state.mode === 'single');
    dom.modeSingleBtn.setAttribute('aria-pressed', String(state.mode === 'single'));
    dom.modeFusionBtn.classList.toggle('is-active', state.mode === 'fusion');
    dom.modeFusionBtn.setAttribute('aria-pressed', String(state.mode === 'fusion'));
    dom.modePartnerBtn.classList.toggle('is-active', state.mode === 'partner');
    dom.modePartnerBtn.setAttribute('aria-pressed', String(state.mode === 'partner'));
    renderModeGuide();
  }

  function setMode(newMode) {
    if (state.mode === newMode) return;
    if (state.arc.active && newMode !== 'single') {
      state.arc.active = false;
      renderArcStatus();
    }

    const prevMode = state.mode;
    state.mode = newMode;
    dom.appShell.dataset.mode = newMode;
    syncModeButtonsUI();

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

    renderCards(mutated);
  }

  function toggleWildcard() {
    state.wildcardEnabled = !state.wildcardEnabled;
    dom.appShell.dataset.wildcard = state.wildcardEnabled ? 'on' : 'off';
    dom.wildcardToggleBtn.setAttribute('aria-pressed', String(state.wildcardEnabled));
    dom.wildcardStateText.textContent = state.wildcardEnabled ? 'On' : 'Off';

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
    renderStudioStripUI();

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

  function setSoundtrackEnabled(enabled) {
    state.soundtrackEnabled = Boolean(enabled);
    if (AudioEngine) {
      const isPhrase = state.durationMode === '4x8' || state.durationMode === '8x8';
      AudioEngine.setCustomBpm(isPhrase ? state.bpm : null);
      AudioEngine.setSoundtrackVolume(state.soundtrackVolume);
      syncAudioActiveElements();
      AudioEngine.setSoundtrackEnabled(state.soundtrackEnabled);
    }
    renderStudioStripUI();
    syncWakeLock();
  }

  function resetDeck() {
    Object.keys(state.locks).forEach((key) => {
      state.locks[key] = false;
    });

    state.arc.active = false;
    renderArcStatus();

    if (state.timerEnabled) {
      state.timerEnabled = false;
      dom.appShell.dataset.timer = 'off';
      dom.timerToggleBtn.setAttribute('aria-pressed', 'false');
      dom.timerStateText.textContent = 'Off';
      dom.timerBar.hidden = true;
      dom.mirrorTimerPill.hidden = true;
    }
    setWarningVisual(false);
    setTimerRunning(false);
    setDurationMode('30');

    if (state.wildcardEnabled) {
      state.wildcardEnabled = false;
      dom.appShell.dataset.wildcard = 'off';
      dom.wildcardToggleBtn.setAttribute('aria-pressed', 'false');
      dom.wildcardStateText.textContent = 'Off';
    }

    state.mode = 'single';
    dom.appShell.dataset.mode = 'single';
    syncModeButtonsUI();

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

    dom.resetBtn.classList.remove('is-resetting');
    void dom.resetBtn.offsetWidth;
    dom.resetBtn.classList.add('is-resetting');

    renderCards(['element', 'bodyCenter', 'dynamic']);
  }

  function setMirrorMode(enabled, { syncBrowserFullscreen = true } = {}) {
    if (state.mirrorMode === enabled) return;
    state.mirrorMode = enabled;
    dom.appShell.dataset.mirror = enabled ? 'on' : 'off';
    dom.mirrorToggleBtn.setAttribute('aria-pressed', String(enabled));
    dom.mirrorHud.hidden = !enabled;
    dom.mirrorTimerPill.hidden = !(enabled && state.timerEnabled);

    if (enabled) {
      window.scrollTo({ top: 0, behavior: 'instant' });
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

  function renderModeGuide() {
    if (!dom.modeGuideCard) return;
    const key = state.arc.active ? 'arc' : state.mode;
    const copy = MODE_GUIDE_COPY[key] || MODE_GUIDE_COPY.single;
    dom.modeGuideCard.hidden = !state.guideVisible;
    if (dom.guideToggleBtn) {
      dom.guideToggleBtn.setAttribute('aria-pressed', String(state.guideVisible));
    }
    if (dom.modeGuideBadge) dom.modeGuideBadge.textContent = copy.badge;
    if (dom.modeGuideTitle) dom.modeGuideTitle.textContent = copy.title;
    if (dom.modeGuideObjective) dom.modeGuideObjective.innerHTML = copy.objective;
  }

  function renderStudioStripUI() {
    dom.soundtrackToggleBtn.setAttribute('aria-pressed', String(state.soundtrackEnabled));
    dom.soundtrackToggleBtn.classList.toggle('is-active', state.soundtrackEnabled);
    if (dom.stripVolWrap) dom.stripVolWrap.hidden = !state.soundtrackEnabled;
    dom.soundtrackVolumeSlider.value = String(Math.round(state.soundtrackVolume * 100));
    dom.soundtrackVolumeValue.textContent = `${Math.round(state.soundtrackVolume * 100)}%`;

    dom.evolveToggleBtn.setAttribute('aria-pressed', String(state.prefs.evolveMode));
    dom.evolveToggleBtn.classList.toggle('is-active', state.prefs.evolveMode);
    dom.appShell.dataset.evolve = state.prefs.evolveMode ? 'on' : 'off';
    dom.evolveBadge.hidden = !state.prefs.evolveMode;

    dom.voiceToggleBtn.setAttribute('aria-pressed', String(state.prefs.voiceEnabled));
    dom.voiceToggleBtn.classList.toggle('is-active', state.prefs.voiceEnabled);

    dom.warningToggleBtn.setAttribute('aria-pressed', String(state.prefs.warningEnabled));
    dom.warningToggleBtn.classList.toggle('is-active', state.prefs.warningEnabled);

    dom.tapStageToggleBtn.setAttribute('aria-pressed', String(state.prefs.tapStageEnabled));
    dom.tapStageToggleBtn.classList.toggle('is-active', state.prefs.tapStageEnabled);
    dom.appShell.dataset.tapStage = state.prefs.tapStageEnabled ? 'on' : 'off';

    dom.connectionLensToggleBtn.setAttribute('aria-pressed', String(state.prefs.partnerConnectionEnabled));
    dom.connectionLensToggleBtn.classList.toggle('is-active', state.prefs.partnerConnectionEnabled);

    const isAll = state.prefs.wildcardScope === 'all';
    dom.wildcardScopeBtn.setAttribute('aria-pressed', String(isAll));
    dom.wildcardScopeBtn.classList.toggle('is-active', isAll);
    dom.wildcardScopeLabel.textContent = isAll ? 'Deck: All' : 'Deck: Solo';

    // Update More Options drawer + subtle active count badge
    if (dom.studioOptionsDrawer) dom.studioOptionsDrawer.hidden = !state.moreOptionsOpen;
    if (dom.moreOptionsBtn) {
      dom.moreOptionsBtn.setAttribute('aria-expanded', String(state.moreOptionsOpen));
      dom.moreOptionsBtn.classList.toggle('is-active', state.moreOptionsOpen);
    }
    if (dom.moreOptionsArrow) dom.moreOptionsArrow.textContent = state.moreOptionsOpen ? '▴' : '▾';
    if (dom.moreOptionsBadge) {
      let activeCustom = 0;
      if (state.prefs.evolveMode) activeCustom++;
      if (!state.prefs.warningEnabled) activeCustom++;
      if (!state.prefs.tapStageEnabled) activeCustom++;
      if (!state.prefs.partnerConnectionEnabled) activeCustom++;
      if (isAll) activeCustom++;
      dom.moreOptionsBadge.textContent = String(activeCustom);
      dom.moreOptionsBadge.hidden = activeCustom === 0;
    }

    dom.audioToggleBtn.setAttribute('aria-pressed', String(state.audioEnabled));
    dom.audioToggleBtn.classList.toggle('is-active', state.audioEnabled);
    dom.audioStateLabel.textContent = state.audioEnabled ? 'Chime' : 'Muted';
    if (AudioEngine) AudioEngine.setChimeEnabled(state.audioEnabled);

    dom.bpmValueLabel.textContent = `${state.bpm} BPM`;

    if (!speechSupported) {
      dom.voiceToggleBtn.disabled = true;
    }

    renderModeGuide();
  }

  // --------------------------------------------------------------------------
  // 13. Timer Engine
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
    if (dom.mirrorTimerState) {
      dom.mirrorTimerState.textContent = running ? 'Pause' : 'Play';
    }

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
    dom.timerToggleBtn.setAttribute('aria-pressed', String(state.timerEnabled));
    dom.timerStateText.textContent = state.timerEnabled ? 'On' : 'Off';
    dom.timerBar.hidden = !state.timerEnabled;
    dom.mirrorTimerPill.hidden = !(state.mirrorMode && state.timerEnabled);

    if (state.timerEnabled) {
      if (AudioEngine) AudioEngine.ensureContext();
      primeSpeech();
      resetTimerInterval();
      setTimerRunning(true);
    } else {
      if (state.arc.active || state.durationMode === 'arc') {
        state.arc.active = false;
        renderArcStatus();
        setDurationMode('30');
      }
      setWarningVisual(false);
      setTimerRunning(false);
    }
  }

  function setDurationMode(mode) {
    if (mode === 'arc') {
      startElementalArc();
      return;
    }

    state.arc.active = false;
    renderArcStatus();

    state.durationMode = mode;
    state.tapTimestamps = [];
    dom.durationBtns.forEach((btn) => {
      const active = btn.dataset.duration === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const isPhraseMode = mode === '4x8' || mode === '8x8';
    dom.tapBpmBtn.hidden = !isPhraseMode;
    if (AudioEngine) {
      AudioEngine.setCustomBpm(isPhraseMode ? state.bpm : null);
    }
    resetTimerInterval();
  }

  function handleTapBpm() {
    const now = performance.now();
    const last = state.tapTimestamps[state.tapTimestamps.length - 1];
    if (last && now - last < 250) {
      return;
    }
    if (last && now - last > 1600) {
      state.tapTimestamps = [];
    }
    state.tapTimestamps.push(now);
    if (state.tapTimestamps.length > 6) {
      state.tapTimestamps.shift();
    }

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
        intervals.length % 2 === 1
          ? intervals[mid]
          : (intervals[mid - 1] + intervals[mid]) / 2;
      const nextBpm = Math.max(55, Math.min(180, Math.round(60000 / medianMs)));
      state.bpm = nextBpm;
      dom.bpmValueLabel.textContent = `${state.bpm} BPM`;
      if (AudioEngine) AudioEngine.setCustomBpm(state.bpm);
      savePrefs();
      resetTimerInterval();
    }
  }

  function toggleAudio() {
    state.audioEnabled = !state.audioEnabled;
    savePrefs();
    renderStudioStripUI();

    if (state.audioEnabled && AudioEngine) {
      const [primaryEl] = getActiveElementNames();
      AudioEngine.playElementChime(primaryEl, 0.7);
    }
  }

  // --------------------------------------------------------------------------
  // 14. Event Listeners
  // --------------------------------------------------------------------------
  dom.modeSingleBtn.addEventListener('click', (e) => {
    setMode('single');
    e.currentTarget.blur();
  });

  dom.modeFusionBtn.addEventListener('click', (e) => {
    setMode('fusion');
    e.currentTarget.blur();
  });

  dom.modePartnerBtn.addEventListener('click', (e) => {
    setMode('partner');
    e.currentTarget.blur();
  });

  dom.timerToggleBtn.addEventListener('click', (e) => {
    toggleTimerEnabled();
    e.currentTarget.blur();
  });

  dom.wildcardToggleBtn.addEventListener('click', (e) => {
    toggleWildcard();
    e.currentTarget.blur();
  });

  dom.resetBtn.addEventListener('click', (e) => {
    resetDeck();
    e.currentTarget.blur();
  });

  dom.mirrorToggleBtn.addEventListener('click', (e) => {
    setMirrorMode(!state.mirrorMode);
    e.currentTarget.blur();
  });

  dom.exitMirrorBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setMirrorMode(false);
  });

  dom.mirrorTimerPill.addEventListener('click', (e) => {
    e.stopPropagation();
    setTimerRunning(!state.timerRunning);
    e.currentTarget.blur();
  });

  // Direct On-Page Studio Strip Listeners
  dom.soundtrackToggleBtn.addEventListener('click', (e) => {
    setSoundtrackEnabled(!state.soundtrackEnabled);
    e.currentTarget.blur();
  });

  dom.soundtrackVolumeSlider.addEventListener('input', (e) => {
    const val = Number(e.target.value) / 100;
    state.soundtrackVolume = val;
    dom.soundtrackVolumeValue.textContent = `${e.target.value}%`;
    if (AudioEngine) AudioEngine.setSoundtrackVolume(val);
    savePrefs();
  });

  dom.soundtrackVolumeSlider.addEventListener('change', (e) => {
    e.currentTarget.blur();
  });

  dom.soundtrackVolumeSlider.addEventListener('pointerup', (e) => {
    e.currentTarget.blur();
  });

  dom.evolveToggleBtn.addEventListener('click', (e) => {
    state.prefs.evolveMode = !state.prefs.evolveMode;
    state.bags.evolveSlots = [];
    savePrefs();
    renderStudioStripUI();
    e.currentTarget.blur();
  });

  dom.voiceToggleBtn.addEventListener('click', (e) => {
    if (!speechSupported) return;
    state.prefs.voiceEnabled = !state.prefs.voiceEnabled;
    savePrefs();
    renderStudioStripUI();
    if (state.prefs.voiceEnabled) {
      speechPrimed = true;
      speakText('Voice callouts on', 0, { force: true });
    } else {
      cancelSpeech();
    }
    e.currentTarget.blur();
  });

  dom.warningToggleBtn.addEventListener('click', (e) => {
    state.prefs.warningEnabled = !state.prefs.warningEnabled;
    if (!state.prefs.warningEnabled) setWarningVisual(false);
    savePrefs();
    renderStudioStripUI();
    e.currentTarget.blur();
  });

  dom.tapStageToggleBtn.addEventListener('click', (e) => {
    state.prefs.tapStageEnabled = !state.prefs.tapStageEnabled;
    savePrefs();
    renderStudioStripUI();
    e.currentTarget.blur();
  });

  dom.connectionLensToggleBtn.addEventListener('click', (e) => {
    state.prefs.partnerConnectionEnabled = !state.prefs.partnerConnectionEnabled;
    savePrefs();
    renderStudioStripUI();
    renderCards([]);
    e.currentTarget.blur();
  });

  dom.wildcardScopeBtn.addEventListener('click', (e) => {
    toggleWildcardScope();
    e.currentTarget.blur();
  });

  dom.startArcBtn.addEventListener('click', (e) => {
    if (state.arc.active) {
      setDurationMode('30');
      setTimerRunning(false);
    } else {
      primeSpeech();
      startElementalArc();
    }
    e.currentTarget.blur();
  });

  dom.jumpSavedBtn.addEventListener('click', (e) => {
    scrollToSection(dom.savedSection);
    e.currentTarget.blur();
  });

  dom.jumpFilterBtn.addEventListener('click', (e) => {
    scrollToSection(dom.filterSection);
    e.currentTarget.blur();
  });

  dom.jumpExamplesBtn.addEventListener('click', (e) => {
    scrollToSection(dom.movementGuideSection);
    e.currentTarget.blur();
  });

  dom.jumpGuideBtn.addEventListener('click', (e) => {
    scrollToSection(dom.guideSection);
    e.currentTarget.blur();
  });

  if (dom.guideToggleBtn) {
    dom.guideToggleBtn.addEventListener('click', (e) => {
      state.guideVisible = !state.guideVisible;
      savePrefs();
      renderModeGuide();
      e.currentTarget.blur();
    });
  }

  if (dom.guideHideBtn) {
    dom.guideHideBtn.addEventListener('click', (e) => {
      state.guideVisible = false;
      savePrefs();
      renderModeGuide();
      e.currentTarget.blur();
    });
  }

  if (dom.guideExamplesBtn) {
    dom.guideExamplesBtn.addEventListener('click', (e) => {
      scrollToSection(dom.movementGuideSection);
      e.currentTarget.blur();
    });
  }

  if (dom.moreOptionsBtn) {
    dom.moreOptionsBtn.addEventListener('click', (e) => {
      state.moreOptionsOpen = !state.moreOptionsOpen;
      renderStudioStripUI();
      e.currentTarget.blur();
    });
  }

  dom.backToStageBtn.addEventListener('click', (e) => {
    scrollToSection(dom.deckTop);
    e.currentTarget.blur();
  });

  dom.filterNoFloorBtn.addEventListener('click', () => {
    const activeBodyCenters = PROMPT_DB.bodyCenters.filter(
      (b) => !state.excluded.bodyCenters.has(b)
    );
    if (activeBodyCenters.length > 1 || !activeBodyCenters.includes('Knees')) {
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
  });

  dom.filterEnableAllBtn.addEventListener('click', () => {
    Object.values(state.excluded).forEach((set) => set.clear());
    clearAllBags();
    savePrefs();
    renderFilterPanel();
  });

  dom.durationBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      setDurationMode(btn.dataset.duration);
      e.currentTarget.blur();
    });
  });

  dom.tapBpmBtn.addEventListener('click', (e) => {
    handleTapBpm();
    e.currentTarget.blur();
  });

  dom.audioToggleBtn.addEventListener('click', (e) => {
    toggleAudio();
    e.currentTarget.blur();
  });

  dom.playPauseBtn.addEventListener('click', (e) => {
    setTimerRunning(!state.timerRunning);
    e.currentTarget.blur();
  });

  dom.lockBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLock(btn.dataset.lockTarget);
      e.currentTarget.blur();
    });
  });

  dom.stage.addEventListener('click', (e) => {
    if (!state.prefs.tapStageEnabled && !state.mirrorMode) return;
    if (e.target.closest('.lock-btn')) return;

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

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && state.mirrorMode) {
      setMirrorMode(false);
      return;
    }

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
    if (e.code === 'Space') {
      dom.drawBtn.classList.remove('is-pressed');
    }
  });

  window.addEventListener('blur', () => {
    dom.drawBtn.classList.remove('is-pressed');
  });

  function stopAllMediaAndTimers() {
    cancelSpeech();
    setTimerRunning(false);
    state.soundtrackEnabled = false;
    if (AudioEngine && typeof AudioEngine.stopAllAudio === 'function') {
      AudioEngine.stopAllAudio();
    }
    renderStudioStripUI();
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
  // 15. PWA Service Worker Registration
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
  // 16. Initial Draw on Load
  // --------------------------------------------------------------------------
  function init() {
    try {
      if (window.self !== window.top) {
        dom.appShell.dataset.embedded = 'true';
      }
    } catch (_) {
      dom.appShell.dataset.embedded = 'true';
    }

    if (AudioEngine) {
      AudioEngine.setChimeEnabled(state.audioEnabled);
      AudioEngine.setCustomBpm(null);
      AudioEngine.setSoundtrackVolume(state.soundtrackVolume);
    }

    state.current.element = dealFromBag('elements');
    state.current.elementCueIdx = nextElementCueIdx(state.current.element);
    state.current.elementUpper = state.current.element;
    state.current.elementUpperCueIdx = state.current.elementCueIdx;
    state.current.elementLower = state.current.elementUpper;
    state.current.elementLowerCueIdx = state.current.elementUpperCueIdx;
    state.current.bodyCenter = dealFromBag('bodyCenters');
    state.current.dynamic = dealFromBag('dynamics');
    state.current.dynamicCueIdx = nextDynamicCueIdx(state.current.dynamic);
    state.current.wildcard = dealFromBag('wildcards');
    state.current.connection = dealFromBag('connections');

    renderStudioStripUI();
    renderMovementGuide();
    renderSavedCombosList();
    renderFilterPanel();
    renderCards([]);
    renderTimerVisuals();
  }

  init();
})();
