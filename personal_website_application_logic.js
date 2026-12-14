// =========================================================================
// 1. CONFIGURATION & DATA CONSTANTS
// =========================================================================
var NOTE_THEMES = {
  cream: 'bg-amber-50 text-stone-900 border border-amber-200/80',
  sage: 'bg-emerald-50 text-stone-900 border border-emerald-200/80',
  sky: 'bg-sky-50 text-stone-900 border border-sky-200/80',
  blush: 'bg-orange-50 text-stone-900 border border-orange-200/80',
};

var DEFAULT_WB_NOTES = [
  {
    id: 'note-1',
    author: 'Ronak',
    text: 'Welcome! Drop a coffee spot recommendation in Chicago or say hello.',
    theme: 'cream',
    x: 36,
    y: 34,
    rot: -1.5,
  },
  {
    id: 'note-2',
    author: 'Maya · Loop',
    text: 'Metric Coffee on Fulton + a morning walk by Oak Street Beach is unbeatable.',
    theme: 'sage',
    x: 280,
    y: 68,
    rot: 1.8,
  },
  {
    id: 'note-3',
    author: 'David',
    text: 'Good luck on the 2027 Solo HYROX build—keep crushing those 1km repeats!',
    theme: 'sky',
    x: 530,
    y: 44,
    rot: -1,
  },
];

var DEFAULT_WB_STICKERS = [
  { id: 'stk-1', emoji: '☕', x: 225, y: 235 },
  { id: 'stk-2', emoji: '🏙️', x: 465, y: 215 },
  { id: 'stk-3', emoji: '🏃', x: 690, y: 255 },
];

var WORKOUT_DAYS = {
  1: {
    tag: 'Lower Strength & Sled Power',
    title: 'Heavy Leg Drive + Compromised 1km Repeats',
    summary:
      'Built to replicate the heavy quad and posterior-chain fatigue immediately following Sled Push and Sled Pull stations before settling back into threshold running pace.',
    duration: 'Duration: 75 min',
    volume: 'Run Vol: 4.0 km',
    exercises: [
      '1. Back Squat — 4 sets × 5 reps @ 80% 1RM (2.5 min rest)',
      '2. Heavy Sled Push — 4 × 25m @ race weight + 20 kg',
      '3. Bulgarian Split Squats — 3 × 8 reps / leg (controlled eccentric)',
      '4. Compromised Finisher — 4 rounds: 150m Sled Pull + 1,000m Run @ 10K effort',
    ],
  },
  2: {
    tag: 'Aerobic Engine & Erg Threshold',
    title: 'SkiErg & Row Intervals + Lakefront Tempo',
    summary:
      'Developing repeatable 500m splits on the SkiErg and Concept2 Rower without redlining heart rate ahead of mid-race running segments.',
    duration: 'Duration: 65 min',
    volume: 'Run Vol: 5.0 km',
    exercises: [
      '1. Warm-up — 1.5 km easy lakefront jog + thoracic mobility',
      '2. SkiErg Threshold — 5 × 500m @ 1:52–1:55/500m pace (60s rest)',
      '3. Concept2 Rower — 4 × 750m @ race pace (75s rest)',
      '4. Aerobic Flush — 3.5 km steady Zone 3 run along Lake Michigan',
    ],
  },
  3: {
    tag: 'Upper Power, Grip & Wall Balls',
    title: 'Sandbag Lunges, Farmers Carry & 100 Wall Ball Endurance',
    summary:
      'Targeting shoulder stamina, grip resilience, and strict breathing cadence under high lactate accumulation for the final HYROX station.',
    duration: 'Duration: 70 min',
    volume: 'Run Vol: 3.0 km',
    exercises: [
      '1. Strict Overhead Press — 4 × 6 reps',
      '2. Heavy Kettlebell Farmers Carry — 4 × 100m @ 2 × 24 kg',
      '3. Sandbag Walking Lunges — 3 × 40m @ 20 kg',
      '4. Station 8 Finisher — 3 × 35 unbroken Wall Balls (9 kg) + 1,000m run',
    ],
  },
  4: {
    tag: 'HYROX Race Simulation',
    title: 'Half-Distance Compromised Running Brick',
    summary:
      'Full race-pace transition practice linking 1km running splits directly into functional stations with zero stationary rest.',
    duration: 'Duration: 80 min',
    volume: 'Run Vol: 6.0 km',
    exercises: [
      '1. 1,000m Run → 1,000m SkiErg',
      '2. 1,000m Run → 50m Sled Push + 50m Sled Pull',
      '3. 1,000m Run → 80m Burpee Broad Jumps',
      '4. 1,000m Run → 1,000m Row + 75 Wall Balls',
    ],
  },
};

// =========================================================================
// 2. THEME & NAVIGATION
// =========================================================================
function toggleTheme() {
  const root = document.documentElement;
  const isDark = root.classList.toggle('dark');
  try {
    localStorage.setItem('rb-theme', isDark ? 'dark' : 'light');
  } catch (e) {}
}

function navigateTo(viewName) {
  const views = document.querySelectorAll('.page-view');
  views.forEach((v) => v.classList.remove('active'));

  const target = document.getElementById('view-' + viewName);
  if (target) {
    target.classList.add('active');
  }

  const navTabs = document.querySelectorAll('.nav-tab');
  navTabs.forEach((tab) => {
    if (tab.getAttribute('data-nav') === viewName) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  if (viewName === 'whiteboard') {
    resizeWhiteboardCanvas();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function copyEmailAddress() {
  const email = 'ronakbosamia@gmail.com';
  const btn = document.getElementById('copy-email-btn');
  const tempInput = document.createElement('input');
  tempInput.value = email;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand('copy');
    if (btn) {
      const original = btn.textContent;
      btn.textContent = 'Copied: ' + email;
      setTimeout(() => {
        btn.textContent = original;
      }, 2200);
    }
  } catch (e) {}
  document.body.removeChild(tempInput);
}

// =========================================================================
// 3. HOBBIES WORKOUT SPLIT SELECTOR
// =========================================================================
function selectWorkoutDay(dayNum) {
  const data = WORKOUT_DAYS[dayNum] || WORKOUT_DAYS[1];
  const buttons = document.querySelectorAll('.workout-day-btn');
  buttons.forEach(function (btn) {
    const isSelected = Number(btn.getAttribute('data-day')) === Number(dayNum);
    if (isSelected) {
      btn.className =
        'workout-day-btn px-3.5 py-1.5 rounded-full text-xs font-medium bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 transition-colors';
    } else {
      btn.className =
        'workout-day-btn px-3.5 py-1.5 rounded-full text-xs font-medium border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors';
    }
  });

  const tagEl = document.getElementById('wd-tag');
  const titleEl = document.getElementById('wd-title');
  const summaryEl = document.getElementById('wd-summary');
  const durationEl = document.getElementById('wd-duration');
  const volumeEl = document.getElementById('wd-volume');
  const listEl = document.getElementById('wd-exercises');

  if (tagEl) tagEl.textContent = data.tag;
  if (titleEl) titleEl.textContent = data.title;
  if (summaryEl) summaryEl.textContent = data.summary;
  if (durationEl) durationEl.textContent = data.duration;
  if (volumeEl) volumeEl.textContent = data.volume;

  if (listEl) {
    listEl.innerHTML = '';
    data.exercises.forEach(function (ex) {
      const li = document.createElement('li');
      li.className =
        'flex items-start gap-2.5 py-1.5 border-b last:border-b-0 border-stone-200/60 dark:border-zinc-800/80';
      li.textContent = ex;
      listEl.appendChild(li);
    });
  }
}

// =========================================================================
// 4. GOLD COAST CHICAGO LIVE WEATHER & INTERACTIVE PIXEL LAKEFRONT
// =========================================================================
var goldCoastWeather = {
  tempF: 32,
  feelsLikeF: 24,
  windMph: 10,
  condition: 'Clear',
  isLoaded: false,
};

var weatherParticles = Array.from({ length: 28 }, function () {
  return {
    x: Math.random() * 200,
    y: Math.random() * 150,
    speed: 0.6 + Math.random() * 1.1,
  };
});

var lakefrontTrailState = {
  scrollX: 0,
  dir: 1,
  autoWalk: true,
  holdDir: 0,
  walkPhase: 0,
  lastFrameMs: Date.now(),
  activeBanner: null,
  lastTriggeredKey: '',
};

var LAKEFRONT_LANDMARKS = [
  { id: 'oak-beach', worldX: 40, label: 'Oak St Beach', banner: 'Oak Street Beach', tag: 'SHORELINE' },
  { id: 'hancock', worldX: 165, label: '875 N. Michigan', banner: '875 N. Michigan (Hancock)', tag: 'GOLD COAST' },
  { id: 'chess-pavilion', worldX: 295, label: 'Chess Pavilion', banner: 'Lincoln Park Chess Pavilion', tag: 'LAKEFRONT' },
  { id: 'north-ave', worldX: 430, label: 'North Ave Beach', banner: 'North Ave Beach House', tag: 'PIER HOUSE' },
  { id: 'lincoln-park', worldX: 565, label: 'Lincoln Park', banner: 'Lincoln Park Conservatory', tag: 'SOUTH POND' },
  { id: 'fullerton', worldX: 700, label: 'Fullerton Lagoon', banner: 'Fullerton Theater on the Lake', tag: 'LAGOON' },
];
var LAKEFRONT_LOOP_LEN = 820;

function getChicagoLocalClock() {
  const now = new Date();
  try {
    const timeStr = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(now);
    const hour24 = Number(
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Chicago',
        hour: 'numeric',
        hour12: false,
      }).format(now)
    );
    return {
      timeLabel: timeStr + ' CST',
      hour: isNaN(hour24) ? 21 : hour24 % 24,
    };
  } catch (e) {
    return { timeLabel: '9:20 PM CST', hour: 21 };
  }
}

function resolveOutfitAndPhase(state) {
  let phase = 'Afternoon';
  if (state.hour >= 5 && state.hour < 11) {
    phase = 'Morning';
  } else if (state.hour >= 11 && state.hour < 17) {
    phase = 'Afternoon';
  } else if (state.hour >= 17 && state.hour < 20) {
    phase = 'Dusk';
  } else {
    phase = 'Night';
  }

  let outfitCode = 'mild';
  let outfitLabel = 'Charcoal Crewneck & Chinos';

  if (state.condition === 'Rain') {
    outfitCode = 'rain';
    outfitLabel = 'Waterproof Shell & Umbrella';
  } else if (state.tempF <= 36 || state.condition === 'Snow') {
    outfitCode = 'freezing';
    outfitLabel = 'Puffer Coat, Knit Beanie & Scarf';
  } else if (state.tempF <= 55) {
    outfitCode = 'chilly';
    outfitLabel = 'Camel Wool Overshirt & Chinos';
  } else if (state.tempF >= 72) {
    outfitCode = 'warm';
    outfitLabel = 'Stone Tee & Sunglasses';
  }

  return { phase: phase, outfitCode: outfitCode, outfitLabel: outfitLabel };
}

function updateChicagoTelemetryUI(state, resolved) {
  const tempEl = document.getElementById('chi-temp');
  const condEl = document.getElementById('chi-condition');
  const timeEl = document.getElementById('chi-local-time');
  const outfitEl = document.getElementById('chi-outfit-label');
  const phaseEl = document.getElementById('chi-time-phase');
  const feelsEl = document.getElementById('chi-feels-like');

  if (tempEl) tempEl.textContent = Math.round(state.tempF) + '°F';
  if (condEl) condEl.textContent = state.condition;
  if (timeEl) timeEl.textContent = state.timeLabel;
  if (outfitEl) outfitEl.textContent = resolved.outfitLabel;
  if (phaseEl) phaseEl.textContent = resolved.phase;
  if (feelsEl) {
    feelsEl.textContent =
      'Feels ' + Math.round(state.feelsLikeF) + '°F · Wind ' + Math.round(state.windMph) + ' mph';
  }
}

function fetchGoldCoastWeather() {
  const url =
    'https://api.open-meteo.com/v1/forecast?latitude=41.9036&longitude=-87.6281&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FChicago';

  fetch(url)
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      if (!data || !data.current) return;
      const code = Number(data.current.weather_code);
      let condition = 'Clear';
      if ([71, 73, 75, 77, 85, 86].includes(code)) {
        condition = 'Snow';
      } else if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(code)) {
        condition = 'Rain';
      } else if ([1, 2, 3, 45, 48].includes(code)) {
        condition = 'Cloudy';
      }

      goldCoastWeather = {
        tempF: Number(data.current.temperature_2m),
        feelsLikeF: Number(data.current.apparent_temperature),
        windMph: Number(data.current.wind_speed_10m),
        condition: condition,
        isLoaded: true,
      };
    })
    .catch(function () {});
}

function renderChicagoPixelScene() {
  const canvas = document.getElementById('chicago-pixel-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = canvas.width;
  const H = canvas.height;
  const nowMs = Date.now();
  const dt = Math.min(0.05, (nowMs - lakefrontTrailState.lastFrameMs) / 1000);
  lakefrontTrailState.lastFrameMs = nowMs;

  const clock = getChicagoLocalClock();
  const state = {
    tempF: goldCoastWeather.tempF,
    feelsLikeF: goldCoastWeather.feelsLikeF,
    windMph: goldCoastWeather.windMph,
    condition: goldCoastWeather.condition,
    hour: clock.hour,
    timeLabel: clock.timeLabel,
  };
  const resolved = resolveOutfitAndPhase(state);
  updateChicagoTelemetryUI(state, resolved);

  // Update Walking Kinematics
  let activeDir = 0;
  if (lakefrontTrailState.holdDir !== 0) {
    activeDir = lakefrontTrailState.holdDir;
    lakefrontTrailState.dir = activeDir;
  } else if (lakefrontTrailState.autoWalk) {
    activeDir = lakefrontTrailState.dir;
  }

  const isWalking = activeDir !== 0;
  if (isWalking) {
    const speedPxPerSec = lakefrontTrailState.holdDir !== 0 ? 52 : 28;
    lakefrontTrailState.scrollX += activeDir * speedPxPerSec * dt;
    lakefrontTrailState.walkPhase += dt * (lakefrontTrailState.holdDir !== 0 ? 13 : 8.5);
  }

  const stride = isWalking ? Math.round(Math.sin(lakefrontTrailState.walkPhase) * 3) : 0;
  const armSwing = isWalking ? Math.round(Math.cos(lakefrontTrailState.walkPhase) * 3) : 0;
  const bob = isWalking
    ? Math.abs(Math.round(Math.sin(lakefrontTrailState.walkPhase)))
    : Math.floor(nowMs / 550) % 2;

  // Sync Landmark Proximity & HTML Pop-Up Pill
  const loopPos = ((lakefrontTrailState.scrollX % LAKEFRONT_LOOP_LEN) + LAKEFRONT_LOOP_LEN) % LAKEFRONT_LOOP_LEN;
  const miles = Math.abs(lakefrontTrailState.scrollX) / 160;

  let nearestLandmark = LAKEFRONT_LANDMARKS[0];
  let minDist = Infinity;
  LAKEFRONT_LANDMARKS.forEach(function (lm) {
    let d = Math.abs(loopPos - lm.worldX);
    if (d > LAKEFRONT_LOOP_LEN / 2) d = LAKEFRONT_LOOP_LEN - d;
    if (d < minDist) {
      minDist = d;
      nearestLandmark = lm;
    }
  });

  const milestoneEl = document.getElementById('chi-trail-milestone');
  if (milestoneEl) {
    milestoneEl.textContent = nearestLandmark.label + ' · ' + miles.toFixed(1) + ' mi';
  }

  const cycleIndex = Math.floor(Math.abs(lakefrontTrailState.scrollX) / LAKEFRONT_LOOP_LEN);
  const triggerKey = cycleIndex + '-' + nearestLandmark.id;
  if (minDist < 42 && triggerKey !== lakefrontTrailState.lastTriggeredKey) {
    lakefrontTrailState.lastTriggeredKey = triggerKey;
    lakefrontTrailState.activeBanner = {
      title: nearestLandmark.banner,
      tag: nearestLandmark.tag,
      startedAt: nowMs,
      duration: 3400,
    };
  }

  const popupEl = document.getElementById('chi-landmark-popup');
  const popupTagEl = document.getElementById('chi-landmark-popup-tag');
  const popupTitleEl = document.getElementById('chi-landmark-popup-title');
  if (popupEl && popupTagEl && popupTitleEl) {
    if (lakefrontTrailState.activeBanner) {
      const b = lakefrontTrailState.activeBanner;
      const elapsed = nowMs - b.startedAt;
      if (elapsed >= b.duration) {
        lakefrontTrailState.activeBanner = null;
        popupEl.style.opacity = '0';
        popupEl.style.transform = 'translate(-50%, -6px) scale(0.96)';
      } else {
        popupTagEl.textContent = b.tag;
        popupTitleEl.textContent = b.title;
        popupEl.style.opacity = '1';
        popupEl.style.transform = 'translate(-50%, 0px) scale(1)';
      }
    } else {
      popupEl.style.opacity = '0';
      popupEl.style.transform = 'translate(-50%, -6px) scale(0.96)';
    }
  }

  // 1. Sky Palette by Time of Day & Weather
  let skyTop = '#38BDF8';
  let skyBottom = '#BAE6FD';
  let lakeColor = '#0284C7';
  let windowLit = false;

  if (resolved.phase === 'Night') {
    skyTop = '#090D16';
    skyBottom = '#1E293B';
    lakeColor = '#0F172A';
    windowLit = true;
  } else if (resolved.phase === 'Dusk') {
    skyTop = '#312E81';
    skyBottom = '#F97316';
    lakeColor = '#1E3A8A';
    windowLit = true;
  } else if (resolved.phase === 'Morning') {
    skyTop = '#0284C7';
    skyBottom = '#FDE68A';
    lakeColor = '#0369A1';
  }

  if (state.condition === 'Cloudy' || state.condition === 'Rain' || state.condition === 'Snow') {
    if (resolved.phase !== 'Night') {
      skyTop = '#475569';
      skyBottom = '#94A3B8';
      lakeColor = '#334155';
    }
  }

  const grad = ctx.createLinearGradient(0, 0, 0, 95);
  grad.addColorStop(0, skyTop);
  grad.addColorStop(1, skyBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, 95);

  // 2. Celestial Body
  if (resolved.phase === 'Night') {
    ctx.fillStyle = '#F8FAFC';
    const stars = [
      [18, 12],
      [44, 24],
      [75, 10],
      [112, 18],
      [148, 9],
      [176, 22],
      [190, 11],
    ];
    stars.forEach(function (pt, idx) {
      if ((Math.floor(nowMs / 650) + idx) % 4 !== 0) {
        ctx.fillRect(pt[0], pt[1], 1, 1);
      }
    });
    ctx.fillStyle = '#FEF08A';
    ctx.fillRect(166, 14, 9, 9);
    ctx.fillStyle = skyTop;
    ctx.fillRect(169, 13, 7, 7);
  } else if (state.condition === 'Clear') {
    ctx.fillStyle = resolved.phase === 'Dusk' ? '#FB923C' : '#FDE047';
    ctx.fillRect(162, resolved.phase === 'Dusk' ? 42 : 16, 12, 12);
  }

  // 3. Far Parallax Layer: Gold Coast High-Rises
  const farShift = Math.floor(lakefrontTrailState.scrollX * 0.25);
  const wrapFar = function (x) {
    return (((x - farShift) % 240) + 240) % 240 - 20;
  };

  const buildings = [
    { x: 8, w: 22, h: 44, color: '#1E293B' },
    { x: 42, w: 18, h: 36, color: '#334155' },
    { x: 96, w: 24, h: 48, color: '#1E293B' },
    { x: 132, w: 20, h: 40, color: '#334155' },
    { x: 168, w: 26, h: 46, color: '#1E293B' },
    { x: 204, w: 22, h: 35, color: '#334155' },
  ];

  buildings.forEach(function (b) {
    const bx = wrapFar(b.x);
    const by = 92 - b.h;
    ctx.fillStyle = b.color;
    ctx.fillRect(bx, by, b.w, b.h);
    if (windowLit) {
      ctx.fillStyle = '#FDE047';
      for (let wy = by + 4; wy < 88; wy += 6) {
        for (let wx = bx + 3; wx < bx + b.w - 4; wx += 5) {
          if ((wx + wy) % 3 !== 0) {
            ctx.fillRect(wx, wy, 2, 2);
          }
        }
      }
    }
  });

  // 3B. Synchronized Physical Landmarks
  LAKEFRONT_LANDMARKS.forEach(function (lm) {
    let relX = lm.worldX - loopPos;
    if (relX > LAKEFRONT_LOOP_LEN / 2) relX -= LAKEFRONT_LOOP_LEN;
    if (relX < -LAKEFRONT_LOOP_LEN / 2) relX += LAKEFRONT_LOOP_LEN;
    const sx = Math.round(100 + relX * 1.1);
    if (sx < -45 || sx > W + 45) return;

    if (lm.id === 'hancock') {
      const hx = sx - 14;
      ctx.fillStyle = '#0F172A';
      for (let row = 0; row < 66; row++) {
        const inset = Math.floor(row / 14);
        ctx.fillRect(hx + inset, 92 - row, 28 - inset * 2, 1);
      }
      ctx.fillStyle = '#94A3B8';
      ctx.fillRect(hx + 8, 15, 1, 12);
      ctx.fillRect(hx + 19, 15, 1, 12);
      if (Math.floor(nowMs / 500) % 2 === 0) {
        ctx.fillStyle = '#EF4444';
        ctx.fillRect(hx + 8, 14, 1, 1);
        ctx.fillRect(hx + 19, 14, 1, 1);
      }
      ctx.fillStyle = '#64748B';
      for (let i = 0; i < 16; i++) {
        ctx.fillRect(hx + 5 + i, 35 + i, 1, 1);
        ctx.fillRect(hx + 21 - i, 35 + i, 1, 1);
        ctx.fillRect(hx + 4 + i, 59 + i, 1, 1);
        ctx.fillRect(hx + 22 - i, 59 + i, 1, 1);
      }
      if (windowLit) {
        ctx.fillStyle = '#FEF08A';
        ctx.fillRect(hx + 10, 32, 8, 2);
        ctx.fillRect(hx + 9, 55, 10, 2);
      }
    } else if (lm.id === 'oak-beach') {
      ctx.fillStyle = state.condition === 'Snow' ? '#F1F5F9' : '#FDE68A';
      ctx.fillRect(sx - 20, 89, 40, 4);
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(sx - 12, 81, 1, 8);
      ctx.fillRect(sx - 7, 81, 1, 8);
      ctx.fillRect(sx - 13, 81, 8, 3);
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(sx - 13, 79, 8, 2);
      ctx.fillStyle = '#78350F';
      ctx.fillRect(sx + 6, 80, 1, 9);
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(sx + 1, 77, 11, 3);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(sx + 4, 77, 2, 3);
      ctx.fillRect(sx + 8, 77, 2, 3);
    } else if (lm.id === 'chess-pavilion') {
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(sx - 16, 76, 32, 3);
      ctx.fillRect(sx - 14, 74, 28, 2);
      ctx.fillStyle = '#64748B';
      ctx.fillRect(sx - 10, 79, 2, 13);
      ctx.fillRect(sx + 8, 79, 2, 13);
      ctx.fillStyle = '#18181B';
      ctx.fillRect(sx - 6, 86, 4, 2);
      ctx.fillRect(sx + 2, 86, 4, 2);
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(sx - 5, 86, 1, 1);
      ctx.fillRect(sx + 3, 86, 1, 1);
    } else if (lm.id === 'north-ave') {
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(sx - 22, 81, 44, 11);
      ctx.fillRect(sx - 15, 75, 30, 6);
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(sx - 23, 80, 46, 2);
      ctx.fillRect(sx - 16, 74, 32, 2);
      ctx.fillStyle = '#1D4ED8';
      ctx.fillRect(sx - 4, 67, 5, 7);
      ctx.fillStyle = '#94A3B8';
      ctx.fillRect(sx + 8, 64, 1, 10);
      ctx.fillStyle = windowLit ? '#FDE047' : '#0369A1';
      for (let px = sx - 17; px <= sx + 15; px += 6) {
        ctx.fillRect(px, 84, 2, 2);
      }
    } else if (lm.id === 'lincoln-park') {
      ctx.fillStyle = '#065F46';
      ctx.fillRect(sx - 18, 82, 36, 10);
      ctx.fillStyle = '#A7F3D0';
      ctx.fillRect(sx - 15, 78, 30, 5);
      ctx.fillRect(sx - 10, 73, 20, 5);
      ctx.fillRect(sx - 5, 69, 10, 4);
      ctx.fillStyle = '#047857';
      ctx.fillRect(sx - 1, 66, 2, 3);
    } else if (lm.id === 'fullerton') {
      ctx.fillStyle = '#E7E5E4';
      ctx.fillRect(sx - 20, 77, 40, 3);
      ctx.fillStyle = '#D6D3D1';
      for (let colX = sx - 17; colX <= sx + 15; colX += 6) {
        ctx.fillRect(colX, 80, 2, 12);
      }
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(sx - 12, 82, 2, 2);
      ctx.fillRect(sx + 10, 82, 2, 2);
    }
  });

  // 4. Lake Michigan Water & Shimmering Reflections
  ctx.fillStyle = lakeColor;
  ctx.fillRect(0, 92, W, 16);
  const waveShift = Math.floor(nowMs / 260) % 12;
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  for (let wx = 4; wx < W; wx += 18) {
    ctx.fillRect((wx + waveShift) % W, 96, 6, 1);
    ctx.fillRect((wx + 9 - waveShift + W) % W, 102, 5, 1);
  }

  // 5. Parkland Verge & Foreground Lakefront Trail
  const vergeColor =
    state.condition === 'Snow'
      ? '#E2E8F0'
      : resolved.phase === 'Night'
      ? '#14532D'
      : '#16A34A';
  ctx.fillStyle = vergeColor;
  ctx.fillRect(0, 108, W, 8);

  ctx.fillStyle = state.condition === 'Snow' ? '#64748B' : '#334155';
  ctx.fillRect(0, 116, W, 34);

  const nearShift = Math.floor(lakefrontTrailState.scrollX * 1.1);
  ctx.fillStyle = '#FACC15';
  for (let dx = -20; dx < W + 20; dx += 22) {
    const dashX = (((dx - nearShift) % (W + 40)) + (W + 40)) % (W + 40) - 20;
    ctx.fillRect(dashX, 132, 10, 1);
  }

  // 6. Midground Vintage Iron Streetlamps
  const midShift = Math.floor(lakefrontTrailState.scrollX * 0.85);
  for (let lx = 0; lx < 260; lx += 86) {
    const lampX = (((lx - midShift) % 260) + 260) % 260 - 15;
    ctx.fillStyle = '#18181B';
    ctx.fillRect(lampX, 82, 2, 34);
    ctx.fillRect(lampX - 2, 80, 6, 2);
    if (windowLit) {
      ctx.fillStyle = '#FEF08A';
      ctx.fillRect(lampX - 1, 77, 4, 3);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.16)';
      ctx.fillRect(lampX - 6, 74, 14, 14);
    } else {
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(lampX - 1, 77, 4, 3);
    }
  }

  // 7. Detailed Pixel Character
  const cx = 94;
  const cy = 91 + bob;
  const facing = lakefrontTrailState.dir;

  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.fillRect(cx - 1, 132, 16, 2);

  const backArmX = facing > 0 ? cx + 2 - armSwing : cx + 9 - armSwing;
  ctx.fillStyle = resolved.outfitCode === 'warm' ? '#C6865C' : '#18181B';
  ctx.fillRect(backArmX, cy + 14, 3, 9);

  const leftLegX = cx + 2 + stride;
  const rightLegX = cx + 8 - stride;
  ctx.fillStyle = '#D6D3D1';
  ctx.fillRect(leftLegX, cy + 25, 4, 12);
  ctx.fillRect(rightLegX, cy + 25, 4, 12);
  ctx.fillStyle = '#A8A29E';
  ctx.fillRect(leftLegX + (facing > 0 ? 0 : 3), cy + 25, 1, 12);
  ctx.fillRect(rightLegX + (facing > 0 ? 0 : 3), cy + 25, 1, 12);

  const leftShoeX = leftLegX + (facing > 0 ? 0 : -1);
  const rightShoeX = rightLegX + (facing > 0 ? 0 : -1);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(leftShoeX, cy + 37, 5, 2);
  ctx.fillRect(rightShoeX, cy + 37, 5, 2);
  ctx.fillStyle = '#57534E';
  ctx.fillRect(leftShoeX, cy + 39, 5, 1);
  ctx.fillRect(rightShoeX, cy + 39, 5, 1);

  let torsoMain = '#27272A';
  let torsoShade = '#18181B';
  if (resolved.outfitCode === 'freezing') {
    torsoMain = '#1E293B';
    torsoShade = '#0F172A';
  } else if (resolved.outfitCode === 'chilly') {
    torsoMain = '#B45309';
    torsoShade = '#78350F';
  } else if (resolved.outfitCode === 'warm') {
    torsoMain = '#E7E5E4';
    torsoShade = '#D6D3D1';
  } else if (resolved.outfitCode === 'rain') {
    torsoMain = '#0F766E';
    torsoShade = '#115E59';
  }

  ctx.fillStyle = torsoMain;
  ctx.fillRect(cx + 1, cy + 12, 12, 13);
  ctx.fillStyle = torsoShade;
  ctx.fillRect(facing > 0 ? cx + 1 : cx + 11, cy + 12, 2, 13);
  ctx.fillRect(cx + 1, cy + 24, 12, 1);

  if (resolved.outfitCode === 'freezing') {
    ctx.fillStyle = torsoShade;
    ctx.fillRect(cx + 1, cy + 16, 12, 1);
    ctx.fillRect(cx + 1, cy + 20, 12, 1);
    ctx.fillStyle = '#C2410C';
    ctx.fillRect(cx + 1, cy + 11, 12, 3);
    ctx.fillStyle = '#EA580C';
    ctx.fillRect(facing > 0 ? cx + 8 : cx + 2, cy + 14, 3, 6);
  } else if (resolved.outfitCode === 'chilly' || resolved.outfitCode === 'rain') {
    ctx.fillStyle = '#FAF9F6';
    ctx.fillRect(cx + 5, cy + 12, 4, 2);
    ctx.fillStyle = torsoShade;
    ctx.fillRect(facing > 0 ? cx + 8 : cx + 5, cy + 14, 1, 11);
  }

  ctx.fillStyle = '#C6865C';
  ctx.fillRect(cx + 5, cy + 10, 4, 2);

  ctx.fillStyle = '#D99B72';
  ctx.fillRect(cx + 2, cy + 2, 10, 8);
  ctx.fillRect(facing > 0 ? cx + 12 : cx + 1, cy + 5, 1, 2);
  ctx.fillStyle = '#B87A52';
  ctx.fillRect(cx + 2, cy + 9, 10, 1);

  if (resolved.outfitCode === 'freezing') {
    ctx.fillStyle = '#9A3412';
    ctx.fillRect(cx + 2, cy - 1, 10, 4);
    ctx.fillStyle = '#7C2D12';
    ctx.fillRect(cx + 2, cy + 2, 10, 1);
    ctx.fillStyle = '#EA580C';
    ctx.fillRect(cx + 5, cy - 3, 4, 2);
  } else {
    ctx.fillStyle = '#18181B';
    ctx.fillRect(cx + 2, cy, 10, 3);
    ctx.fillRect(facing > 0 ? cx + 2 : cx + 10, cy + 2, 2, 4);
  }

  if (resolved.outfitCode === 'warm') {
    ctx.fillStyle = '#09090B';
    ctx.fillRect(facing > 0 ? cx + 6 : cx + 2, cy + 4, 6, 2);
    ctx.fillStyle = '#38BDF8';
    ctx.fillRect(facing > 0 ? cx + 7 : cx + 3, cy + 4, 1, 1);
  } else {
    const eyeX = facing > 0 ? cx + 9 : cx + 4;
    ctx.fillStyle = '#18181B';
    ctx.fillRect(eyeX, cy + 5, 1, 2);
    ctx.fillRect(eyeX - (facing > 0 ? 1 : 0), cy + 4, 2, 1);
  }

  const frontArmX = facing > 0 ? cx + 5 + armSwing : cx + 6 + armSwing;
  ctx.fillStyle = resolved.outfitCode === 'warm' ? '#D99B72' : torsoMain;
  ctx.fillRect(frontArmX, cy + 13, 3, 8);
  ctx.fillStyle = '#D99B72';
  ctx.fillRect(frontArmX, cy + 21, 3, 2);

  if (resolved.outfitCode === 'rain') {
    const umbX = facing > 0 ? cx + 8 : cx + 5;
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(umbX, cy - 10, 1, 22);
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(umbX - 10, cy - 13, 21, 3);
    ctx.fillRect(umbX - 7, cy - 15, 15, 2);
  } else if (resolved.phase === 'Morning') {
    const cupX = facing > 0 ? frontArmX + 3 : frontArmX - 3;
    ctx.fillStyle = '#FAF9F6';
    ctx.fillRect(cupX, cy + 19, 3, 4);
    ctx.fillStyle = '#9A3412';
    ctx.fillRect(cupX, cy + 20, 3, 1);
    if (Math.floor(nowMs / 350) % 2 === 0) {
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.fillRect(cupX + 1, cy + 16, 1, 2);
    }
  }

  // 8. Weather Precipitation
  if (state.condition === 'Snow' || state.condition === 'Rain') {
    weatherParticles.forEach(function (p) {
      p.y += state.condition === 'Snow' ? p.speed * 0.7 : p.speed * 2.4;
      p.x -= state.condition === 'Snow' ? 0.25 : 0.6;
      if (p.y > H) {
        p.y = 0;
        p.x = Math.random() * W;
      }
      if (p.x < 0) p.x = W;

      if (state.condition === 'Snow') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), 2, 2);
      } else {
        ctx.fillStyle = '#93C5FD';
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), 1, 4);
      }
    });
  }
}

function toggleLakefrontAutoWalk() {
  lakefrontTrailState.autoWalk = !lakefrontTrailState.autoWalk;
  const btn = document.getElementById('chi-walk-toggle');
  if (btn) {
    btn.textContent = lakefrontTrailState.autoWalk ? 'Pause' : 'Walk';
  }
}

function initChicagoCompanion() {
  const canvas = document.getElementById('chicago-pixel-canvas');
  const leftBtn = document.getElementById('chi-walk-left');
  const rightBtn = document.getElementById('chi-walk-right');

  if (canvas) {
    canvas.addEventListener('click', function (e) {
      const rect = canvas.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      if (relX < 0.35) {
        lakefrontTrailState.dir = -1;
        lakefrontTrailState.autoWalk = true;
      } else if (relX > 0.65) {
        lakefrontTrailState.dir = 1;
        lakefrontTrailState.autoWalk = true;
      } else {
        toggleLakefrontAutoWalk();
      }
      const toggleBtn = document.getElementById('chi-walk-toggle');
      if (toggleBtn) {
        toggleBtn.textContent = lakefrontTrailState.autoWalk ? 'Pause' : 'Walk';
      }
    });

    canvas.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        lakefrontTrailState.holdDir = -1;
        lakefrontTrailState.dir = -1;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        lakefrontTrailState.holdDir = 1;
        lakefrontTrailState.dir = 1;
      } else if (e.key === ' ') {
        e.preventDefault();
        toggleLakefrontAutoWalk();
      }
    });

    canvas.addEventListener('keyup', function (e) {
      if (['ArrowLeft', 'ArrowRight', 'a', 'A', 'd', 'D'].includes(e.key)) {
        lakefrontTrailState.holdDir = 0;
      }
    });
  }

  function bindHoldButton(btn, dirVal) {
    if (!btn) return;
    const startHold = function (e) {
      e.preventDefault();
      lakefrontTrailState.holdDir = dirVal;
      lakefrontTrailState.dir = dirVal;
    };
    const endHold = function () {
      if (lakefrontTrailState.holdDir === dirVal) {
        lakefrontTrailState.holdDir = 0;
      }
    };
    btn.addEventListener('mousedown', startHold);
    btn.addEventListener('touchstart', startHold, { passive: false });
    btn.addEventListener('mouseup', endHold);
    btn.addEventListener('mouseleave', endHold);
    btn.addEventListener('touchend', endHold);
  }

  bindHoldButton(leftBtn, -1);
  bindHoldButton(rightBtn, 1);

  renderChicagoPixelScene();
  fetchGoldCoastWeather();
  setInterval(fetchGoldCoastWeather, 600000);

  function animationLoop() {
    renderChicagoPixelScene();
    requestAnimationFrame(animationLoop);
  }
  requestAnimationFrame(animationLoop);
}

// =========================================================================
// 5. INTERACTIVE WHITEBOARD (NOTES, STICKERS & DRY-ERASE MARKER)
// =========================================================================
var wbMode = 'note';
var wbNotes = [];
var wbStickers = [];
var wbMarkerColor = '#18181B';
var wbIsDrawing = false;
var wbCanvas = null;
var wbCtx = null;

function cloneList(arr) {
  return arr.map(function (item) {
    return Object.assign({}, item);
  });
}

function safeLoadArray(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw || raw === 'undefined' || raw === 'null') {
      return cloneList(fallback);
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : cloneList(fallback);
  } catch (e) {
    return cloneList(fallback);
  }
}

function saveWhiteboardData() {
  try {
    localStorage.setItem('rb-wb-notes', JSON.stringify(wbNotes));
    localStorage.setItem('rb-wb-stickers', JSON.stringify(wbStickers));
  } catch (e) {}
}

function setWhiteboardMode(mode) {
  wbMode = mode;
  const modes = ['note', 'sticker', 'draw'];
  modes.forEach(function (m) {
    const btn = document.getElementById('wb-mode-' + m);
    const panel = document.getElementById('wb-panel-' + m);
    if (btn) {
      btn.className =
        m === mode
          ? 'px-3.5 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 shadow-sm transition-all'
          : 'px-3.5 py-1.5 rounded-full text-xs font-medium text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-all';
    }
    if (panel) {
      if (m === mode) {
        panel.classList.remove('hidden');
        if (m !== 'note') panel.classList.add('flex');
      } else {
        panel.classList.add('hidden');
        panel.classList.remove('flex');
      }
    }
  });

  const itemsLayer = document.getElementById('whiteboard-items-layer');
  if (wbCanvas && itemsLayer) {
    if (mode === 'draw') {
      wbCanvas.style.pointerEvents = 'auto';
      wbCanvas.style.cursor = 'crosshair';
      itemsLayer.style.pointerEvents = 'none';
    } else {
      wbCanvas.style.pointerEvents = 'none';
      itemsLayer.style.pointerEvents = 'auto';
    }
  }
}

function makeElementDraggable(el, itemObj) {
  let startX = 0;
  let startY = 0;
  let origX = itemObj.x;
  let origY = itemObj.y;

  function onPointerDown(e) {
    if (wbMode === 'draw') return;
    e.preventDefault();
    el.classList.add('dragging');
    const pt = e.touches ? e.touches[0] : e;
    startX = pt.clientX;
    startY = pt.clientY;
    origX = itemObj.x;
    origY = itemObj.y;

    document.addEventListener('mousemove', onPointerMove);
    document.addEventListener('mouseup', onPointerUp);
    document.addEventListener('touchmove', onPointerMove, { passive: false });
    document.addEventListener('touchend', onPointerUp);
  }

  function onPointerMove(e) {
    e.preventDefault();
    const pt = e.touches ? e.touches[0] : e;
    const stage = document.getElementById('whiteboard-stage');
    const maxW = stage ? stage.clientWidth - el.offsetWidth - 8 : 600;
    const maxH = stage ? stage.clientHeight - el.offsetHeight - 8 : 380;

    itemObj.x = Math.max(8, Math.min(maxW, origX + (pt.clientX - startX)));
    itemObj.y = Math.max(8, Math.min(maxH, origY + (pt.clientY - startY)));
    el.style.left = itemObj.x + 'px';
    el.style.top = itemObj.y + 'px';
  }

  function onPointerUp() {
    el.classList.remove('dragging');
    saveWhiteboardData();
    document.removeEventListener('mousemove', onPointerMove);
    document.removeEventListener('mouseup', onPointerUp);
    document.removeEventListener('touchmove', onPointerMove);
    document.removeEventListener('touchend', onPointerUp);
  }

  el.addEventListener('mousedown', onPointerDown);
  el.addEventListener('touchstart', onPointerDown, { passive: false });
}

function renderWhiteboardItems() {
  const container = document.getElementById('whiteboard-items-layer');
  if (!container) return;
  container.innerHTML = '';

  wbNotes.forEach(function (note) {
    const card = document.createElement('div');
    const themeClasses = NOTE_THEMES[note.theme] || NOTE_THEMES.cream;
    card.className = 'sticky-note ' + themeClasses;
    card.style.left = note.x + 'px';
    card.style.top = note.y + 'px';
    card.style.transform = 'rotate(' + (note.rot || 0) + 'deg)';

    const bodyP = document.createElement('p');
    bodyP.className = 'text-xs sm:text-sm leading-snug font-normal mb-2.5';
    bodyP.textContent = note.text;

    const footerDiv = document.createElement('div');
    footerDiv.className = 'flex items-center justify-between text-[11px] font-mono opacity-75';
    footerDiv.textContent = '— ' + (note.author || 'Guest');

    card.appendChild(bodyP);
    card.appendChild(footerDiv);

    card.addEventListener('dblclick', function () {
      wbNotes = wbNotes.filter(function (n) {
        return n.id !== note.id;
      });
      saveWhiteboardData();
      renderWhiteboardItems();
    });

    makeElementDraggable(card, note);
    container.appendChild(card);
  });

  wbStickers.forEach(function (stk) {
    const badge = document.createElement('div');
    badge.className = 'wb-sticker';
    badge.style.left = stk.x + 'px';
    badge.style.top = stk.y + 'px';
    badge.textContent = stk.emoji;

    badge.addEventListener('dblclick', function () {
      wbStickers = wbStickers.filter(function (s) {
        return s.id !== stk.id;
      });
      saveWhiteboardData();
      renderWhiteboardItems();
    });

    makeElementDraggable(badge, stk);
    container.appendChild(badge);
  });
}

function handleAddStickyNote(e) {
  e.preventDefault();
  const authorInput = document.getElementById('wb-note-author');
  const textInput = document.getElementById('wb-note-text');
  const themeSelect = document.getElementById('wb-note-theme');

  const text = textInput ? textInput.value.trim() : '';
  if (!text) return;

  wbNotes.push({
    id: 'note-' + Date.now(),
    author: authorInput && authorInput.value.trim() ? authorInput.value.trim() : 'Guest',
    text: text,
    theme: themeSelect ? themeSelect.value : 'cream',
    x: 40 + Math.floor(Math.random() * 260),
    y: 40 + Math.floor(Math.random() * 180),
    rot: Number(((Math.random() - 0.5) * 4).toFixed(1)),
  });

  if (textInput) textInput.value = '';
  saveWhiteboardData();
  renderWhiteboardItems();
}

function addStickerToBoard(emoji) {
  wbStickers.push({
    id: 'stk-' + Date.now(),
    emoji: emoji,
    x: 100 + Math.floor(Math.random() * 340),
    y: 90 + Math.floor(Math.random() * 220),
  });
  saveWhiteboardData();
  renderWhiteboardItems();
}

function setMarkerColor(hex) {
  wbMarkerColor = hex;
}

function clearWhiteboardInk() {
  if (!wbCanvas || !wbCtx) return;
  wbCtx.clearRect(0, 0, wbCanvas.width, wbCanvas.height);
  try {
    localStorage.removeItem('rb-wb-ink');
  } catch (e) {}
}

function resizeWhiteboardCanvas() {
  const stage = document.getElementById('whiteboard-stage');
  if (!stage || !wbCanvas) return;
  const savedData = wbCanvas.width > 0 ? wbCanvas.toDataURL() : null;
  wbCanvas.width = stage.clientWidth || 800;
  wbCanvas.height = stage.clientHeight || 460;
  if (savedData && savedData !== 'data:,') {
    const img = new Image();
    img.onload = function () {
      if (wbCtx) wbCtx.drawImage(img, 0, 0);
    };
    img.src = savedData;
  }
}

function resetWhiteboard() {
  wbNotes = cloneList(DEFAULT_WB_NOTES);
  wbStickers = cloneList(DEFAULT_WB_STICKERS);
  saveWhiteboardData();
  clearWhiteboardInk();
  renderWhiteboardItems();
}

function initWhiteboard() {
  wbNotes = safeLoadArray('rb-wb-notes', DEFAULT_WB_NOTES);
  wbStickers = safeLoadArray('rb-wb-stickers', DEFAULT_WB_STICKERS);
  wbCanvas = document.getElementById('whiteboard-draw-canvas');

  if (wbCanvas) {
    wbCtx = wbCanvas.getContext('2d');
    resizeWhiteboardCanvas();

    try {
      const savedInk = localStorage.getItem('rb-wb-ink');
      if (savedInk && savedInk !== 'undefined' && savedInk !== 'null') {
        const img = new Image();
        img.onload = function () {
          if (wbCtx) wbCtx.drawImage(img, 0, 0);
        };
        img.src = savedInk;
      }
    } catch (e) {}

    function getCanvasPoint(e) {
      const rect = wbCanvas.getBoundingClientRect();
      const pt = e.touches ? e.touches[0] : e;
      return {
        x: pt.clientX - rect.left,
        y: pt.clientY - rect.top,
      };
    }

    function startDraw(e) {
      if (wbMode !== 'draw' || !wbCtx) return;
      e.preventDefault();
      wbIsDrawing = true;
      const pt = getCanvasPoint(e);
      wbCtx.beginPath();
      wbCtx.moveTo(pt.x, pt.y);
      wbCtx.strokeStyle = wbMarkerColor;
      wbCtx.lineWidth = 3;
      wbCtx.lineCap = 'round';
      wbCtx.lineJoin = 'round';
    }

    function moveDraw(e) {
      if (!wbIsDrawing || wbMode !== 'draw' || !wbCtx) return;
      e.preventDefault();
      const pt = getCanvasPoint(e);
      wbCtx.lineTo(pt.x, pt.y);
      wbCtx.stroke();
    }

    function endDraw() {
      if (!wbIsDrawing) return;
      wbIsDrawing = false;
      try {
        localStorage.setItem('rb-wb-ink', wbCanvas.toDataURL());
      } catch (e) {}
    }

    wbCanvas.addEventListener('mousedown', startDraw);
    wbCanvas.addEventListener('mousemove', moveDraw);
    window.addEventListener('mouseup', endDraw);
    wbCanvas.addEventListener('touchstart', startDraw, { passive: false });
    wbCanvas.addEventListener('touchmove', moveDraw, { passive: false });
    window.addEventListener('touchend', endDraw);
  }

  renderWhiteboardItems();
  setWhiteboardMode('note');
}

// =========================================================================
// 6. BOOTSTRAP APPLICATION
// =========================================================================
function bootstrapSite() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  selectWorkoutDay(1);
  initChicagoCompanion();
  initWhiteboard();
  window.addEventListener('resize', resizeWhiteboardCanvas);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapSite);
} else {
  bootstrapSite();
}
