function navigateCole(tab) {
  document.querySelectorAll('.cole-view').forEach((v) => v.classList.remove('active'));
  const target = document.getElementById('cole-' + tab);
  if (target) target.classList.add('active');

  document.querySelectorAll('.cole-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-nav') === tab);
  });
  if (tab === 'whiteboard' && typeof resizeWhiteboardCanvas === 'function') {
    resizeWhiteboardCanvas();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

const PPLA_WORKOUT_DAYS = {
  1: {
    tag: 'Day 1 · Push',
    title: 'Push (Chest, Shoulders, Light Triceps)',
    summary: 'Balanced pressing volume paired with side-delt isolation and light tricep pump work. Leave 1–2 reps in reserve on compound presses.',
    duration: 'Split: Push',
    volume: '5 Exercises',
    exercises: [
      '1. Barbell or Dumbbell Bench Press — 3 × 6–10 (RPE 7–8)',
      '2. Incline Dumbbell Press or Machine Chest Press — 3 × 8–12',
      '3. Seated Dumbbell or Machine Shoulder Press — 2–3 × 8–12',
      '4. Cable or Machine Lateral Raises — 3–4 × 12–20',
      '5. Tricep Rope Pressdown (light/pump) — 2 × 12–15',
    ],
  },
  2: {
    tag: 'Day 2 · Pull',
    title: 'Pull (Back, Rear Delts, Light Biceps)',
    summary: 'Horizontal and vertical pulling for back thickness and width, finished with rear-delt stability and light bicep pump work.',
    duration: 'Split: Pull',
    volume: '5 Exercises',
    exercises: [
      '1. Chest-Supported Row or Cable Row — 3 × 8–12',
      '2. Lat Pulldown or Pull-Ups — 3 × 8–12',
      '3. Single-Arm Dumbbell Row or T-Bar Row — 2 × 8–12',
      '4. Reverse Pec Deck or Rear Delt Cable Fly — 3 × 15–20',
      '5. EZ-Bar or Cable Curl (light/pump) — 2 × 12–15',
    ],
  },
  3: {
    tag: 'Day 3 · Legs',
    title: 'Legs (Quads, Hamstrings, Calves)',
    summary: 'Focused lower-body hypertrophy targeting quads, hamstrings, and calves with controlled eccentrics and double progression.',
    duration: 'Split: Legs',
    volume: '5 Exercises',
    exercises: [
      '1. Barbell Back Squat or Hack Squat — 3 × 6–10',
      '2. Romanian Deadlift (Barbell or Dumbbell) — 3 × 8–12',
      '3. Leg Press or Bulgarian Split Squat — 2–3 × 10–15',
      '4. Seated or Lying Leg Curl — 2–3 × 10–15',
      '5. Standing Calf Raise — 3–4 × 10–15',
    ],
  },
  4: {
    tag: 'Day 4 · Arms',
    title: 'Arms (12–16 Total Working Sets)',
    summary: 'Dedicated arm specialization pairing heavy compound tricep loading with stretched-position bicep and tricep isolations.',
    duration: 'Split: Arms',
    volume: '12–16 Working Sets',
    exercises: [
      '1. Close-Grip Bench Press or Dip — 3 × 6–10 (rest 2–3 min)',
      '2. EZ-Bar or Dumbbell Curl — 3 × 8–12 (rest 90–120 s)',
      '3. Overhead Cable Tricep Extension — 3 × 10–15 (rest 60–90 s)',
      '4. Incline Dumbbell Curl — 3 × 10–15 (rest 60–90 s)',
      '5. Cable Rope Pressdown (optional) — 2–3 × 12–15 (rest 60 s)',
      '6. Hammer Curl or Reverse Curl (optional) — 2–3 × 12–15 (rest 60 s)',
    ],
  },
};

const HYROX_WORKOUT_DAYS = {
  1: {
    tag: 'Lower Strength & Sled Power',
    title: 'Heavy Leg Drive + Compromised 1km Repeats',
    summary: 'Built to replicate heavy quad and posterior-chain fatigue after Sled Push and Sled Pull stations before threshold running.',
    duration: 'Duration: 75 min',
    volume: 'Run Vol: 4.0 km',
    exercises: [
      '1. Back Squat — 4 sets × 5 reps @ 80% 1RM (2.5 min rest)',
      '2. Heavy Sled Push — 4 × 25m @ race weight + 20 kg',
      '3. Bulgarian Split Squats — 3 × 8 reps / leg',
      '4. Finisher — 4 rounds: 150m Sled Pull + 1,000m Run @ 10K effort',
    ],
  },
  2: {
    tag: 'Aerobic Engine & Erg Threshold',
    title: 'SkiErg & Row Intervals + Lakefront Tempo',
    summary: 'Developing repeatable 500m splits on the SkiErg and Concept2 Rower without redlining heart rate ahead of mid-race running.',
    duration: 'Duration: 65 min',
    volume: 'Run Vol: 5.0 km',
    exercises: [
      '1. Warm-up — 1.5 km easy lakefront jog + mobility',
      '2. SkiErg Threshold — 5 × 500m @ 1:52–1:55/500m (60s rest)',
      '3. Concept2 Rower — 4 × 750m @ race pace (75s rest)',
      '4. Aerobic Flush — 3.5 km steady Zone 3 run',
    ],
  },
  3: {
    tag: 'Upper Power, Grip & Wall Balls',
    title: 'Sandbag Lunges, Farmers Carry & Wall Balls',
    summary: 'Targeting shoulder stamina, grip resilience, and strict breathing cadence under lactate accumulation.',
    duration: 'Duration: 70 min',
    volume: 'Run Vol: 3.0 km',
    exercises: [
      '1. Strict Overhead Press — 4 × 6 reps',
      '2. Heavy KB Farmers Carry — 4 × 100m @ 2 × 24 kg',
      '3. Sandbag Walking Lunges — 3 × 40m @ 20 kg',
      '4. Finisher — 3 × 35 Wall Balls (9 kg) + 1,000m run',
    ],
  },
  4: {
    tag: 'HYROX Race Simulation',
    title: 'Half-Distance Compromised Running Brick',
    summary: 'Full race-pace transition practice linking 1km running splits directly into functional stations.',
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

const KB_WORKOUT_DAYS = {
  1: {
    tag: 'Day 1 · Power & Hinge',
    title: 'KB Swings & Turkish Get-Up',
    summary: 'Explosive posterior-chain power paired with controlled shoulder stability and full-body coordination.',
    duration: 'Duration: 35–40 min',
    volume: 'Hinge & Core',
    exercises: [
      '1. Two-Hand KB Swing — 10 × 10 EMOM (crisp hip snap)',
      '2. Turkish Get-Up — 5 reps / side (alternate, unhurried pace)',
      '3. Goblet Squat Hold (prying) — 3 × 30 s recovery mobility',
      '4. Suitcase Carry — 3 × 40 m / side',
    ],
  },
  2: {
    tag: 'Day 2 · Clean & Press',
    title: 'Double KB Clean, Press & Front Squat',
    summary: 'Strength-endurance ladder focusing on rack stability, overhead lockout, and bracing under load.',
    duration: 'Duration: 40 min',
    volume: 'Armor Building',
    exercises: [
      '1. Armor Building Complex (2 Cleans, 1 Press, 3 Front Squats) — 10–15 rounds EMOM',
      '2. Single-Arm KB Row — 3 × 10 / side',
      '3. Dead Bug or Hollow Hold — 3 × 40 s',
    ],
  },
  3: {
    tag: 'Day 3 · Conditioning',
    title: 'KB Snatch & Flow Conditioning',
    summary: 'High-output conditioning linking dynamic ballistic pulls with unilateral leg work and grip endurance.',
    duration: 'Duration: 30–35 min',
    volume: 'Work Capacity',
    exercises: [
      '1. KB Snatch — 5 × 8 / side (rest 60 s between sets)',
      '2. Reverse Lunge (rack position) — 3 × 8 / leg',
      '3. KB Halo — 3 × 10 / direction',
      '4. Double KB Farmers Carry — 4 × 50 m',
    ],
  },
  4: {
    tag: 'Day 4 · Mobility & Flow',
    title: 'Active Recovery & KB Complex Flow',
    summary: 'Lighter bell flow focused on joint health, thoracic rotation, and steady nasal breathing.',
    duration: 'Duration: 25–30 min',
    volume: 'Zone 2 Flow',
    exercises: [
      '1. KB Windmill — 3 × 5 / side (light bell)',
      '2. Cossack Squat — 3 × 6 / side',
      '3. Around-the-World Pass — 3 × 45 s',
      '4. Light KB Swing — 4 × 15 (easy rhythmic pace)',
    ],
  },
};

let activeColeSplit = 'ppla';

function toggleColeTheme() {
  const isLight = document.documentElement.classList.toggle('light');
  const icon = document.getElementById('cole-theme-icon');
  if (icon) icon.textContent = isLight ? '🌙' : '☀️';
  try { localStorage.setItem('cole-theme', isLight ? 'light' : 'dark'); } catch (e) {}
}

function applySavedColeTheme() {
  try {
    const saved = localStorage.getItem('cole-theme');
    const icon = document.getElementById('cole-theme-icon');
    if (saved === 'dark') {
      document.documentElement.classList.remove('light');
      if (icon) icon.textContent = '☀️';
    } else {
      document.documentElement.classList.add('light');
      if (icon) icon.textContent = '🌙';
    }
  } catch (e) {}
}

function switchSplit(key) {
  activeColeSplit = ['hyrox', 'kb'].includes(key) ? key : 'ppla';
  const pplaBtn = document.getElementById('btn-ppla');
  const hyroxBtn = document.getElementById('btn-hyrox');
  const kbBtn = document.getElementById('btn-kb');
  const heading = document.getElementById('wp-heading');
  const cadence = document.getElementById('wp-cadence-box');
  const activeCls = 'px-4 py-1.5 rounded-full text-xs font-semibold bg-white text-black transition';
  const inactiveCls = 'px-4 py-1.5 rounded-full text-xs font-semibold text-zinc-400 hover:text-white transition';
  if (pplaBtn) pplaBtn.className = activeColeSplit === 'ppla' ? activeCls : inactiveCls;
  if (hyroxBtn) hyroxBtn.className = activeColeSplit === 'hyrox' ? activeCls : inactiveCls;
  if (kbBtn) kbBtn.className = activeColeSplit === 'kb' ? activeCls : inactiveCls;
  if (heading) {
    heading.textContent = activeColeSplit === 'ppla'
      ? '4-Day Push, Pull, Legs & Arms Split'
      : activeColeSplit === 'hyrox'
      ? '4-Day Weekly Hybrid Split'
      : '4-Day Kettlebell Conditioning Split';
  }
  if (cadence) cadence.classList.toggle('hidden', activeColeSplit !== 'ppla');
  selectColeDay(1);
}

function selectColeDay(dayNum) {
  const ds = activeColeSplit === 'ppla' ? PPLA_WORKOUT_DAYS : activeColeSplit === 'hyrox' ? HYROX_WORKOUT_DAYS : KB_WORKOUT_DAYS;
  const data = ds[dayNum] || ds[1];
  document.querySelectorAll('.cole-day-btn').forEach((btn) => {
    const active = Number(btn.getAttribute('data-day')) === Number(dayNum);
    btn.className = active
      ? 'cole-day-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-orange-500 text-black transition'
      : 'cole-day-btn px-3.5 py-1.5 rounded-full text-xs font-semibold border cole-border text-zinc-300 hover:bg-white/10 transition';
  });
  document.getElementById('wd-tag').textContent = data.tag;
  document.getElementById('wd-title').textContent = data.title;
  document.getElementById('wd-summary').textContent = data.summary;
  document.getElementById('wd-duration').textContent = data.duration;
  document.getElementById('wd-volume').textContent = data.volume;
  const ul = document.getElementById('wd-exercises');
  ul.innerHTML = '';
  data.exercises.forEach((ex) => {
    const li = document.createElement('li');
    li.className = 'py-1.5 border-b last:border-b-0 border-white/10';
    li.textContent = ex;
    ul.appendChild(li);
  });
}

// Gold Coast Weather & Pixel Lakefront
var goldCoastWeather = { tempF: 32, feelsLikeF: 24, windMph: 10, condition: 'Clear' };
var weatherParticles = Array.from({ length: 28 }, () => ({ x: Math.random() * 200, y: Math.random() * 150, speed: 0.6 + Math.random() * 1.1 }));
var lakefrontTrailState = { scrollX: 0, dir: 1, autoWalk: true, holdDir: 0, walkPhase: 0, lastFrameMs: Date.now(), activeBanner: null, lastTriggeredKey: '' };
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
    const timeLabel = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: 'numeric', minute: '2-digit', hour12: true }).format(now) + ' CST';
    const hour = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: 'numeric', hour12: false }).format(now)) % 24;
    return { timeLabel, hour: isNaN(hour) ? 15 : hour };
  } catch (e) { return { timeLabel: '3:15 PM CST', hour: 15 }; }
}

function resolveOutfitAndPhase(state) {
  let phase = state.hour >= 5 && state.hour < 11 ? 'Morning' : state.hour >= 11 && state.hour < 17 ? 'Afternoon' : state.hour >= 17 && state.hour < 20 ? 'Dusk' : 'Night';
  let outfitCode = 'mild', outfitLabel = 'Charcoal Crewneck & Chinos';
  if (state.condition === 'Rain') { outfitCode = 'rain'; outfitLabel = 'Waterproof Shell & Umbrella'; }
  else if (state.tempF <= 36 || state.condition === 'Snow') { outfitCode = 'freezing'; outfitLabel = 'Puffer Coat, Knit Beanie & Scarf'; }
  else if (state.tempF <= 55) { outfitCode = 'chilly'; outfitLabel = 'Camel Wool Overshirt & Chinos'; }
  else if (state.tempF >= 72) { outfitCode = 'warm'; outfitLabel = 'Stone Tee & Sunglasses'; }
  return { phase, outfitCode, outfitLabel };
}

function fetchGoldCoastWeather() {
  fetch('https://api.open-meteo.com/v1/forecast?latitude=41.9036&longitude=-87.6281&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FChicago')
    .then((r) => r.json())
    .then((data) => {
      if (!data || !data.current) return;
      const code = Number(data.current.weather_code);
      const condition = [71,73,75,77,85,86].includes(code) ? 'Snow' : [51,53,55,56,57,61,63,65,66,67,80,81,82,95,96,99].includes(code) ? 'Rain' : [1,2,3,45,48].includes(code) ? 'Cloudy' : 'Clear';
      goldCoastWeather = { tempF: Number(data.current.temperature_2m), feelsLikeF: Number(data.current.apparent_temperature), windMph: Number(data.current.wind_speed_10m), condition };
    }).catch(() => {});
}

function toggleLakefrontAutoWalk() {
  lakefrontTrailState.autoWalk = !lakefrontTrailState.autoWalk;
  const btn = document.getElementById('chi-walk-toggle');
  if (btn) btn.textContent = lakefrontTrailState.autoWalk ? 'Pause' : 'Walk';
}

function renderChicagoPixelScene() {
  const canvas = document.getElementById('chicago-pixel-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height, nowMs = Date.now();
  const dt = Math.min(0.05, (nowMs - lakefrontTrailState.lastFrameMs) / 1000);
  lakefrontTrailState.lastFrameMs = nowMs;

  const clock = getChicagoLocalClock();
  const state = { ...goldCoastWeather, hour: clock.hour, timeLabel: clock.timeLabel };
  const resolved = resolveOutfitAndPhase(state);

  document.getElementById('chi-temp').textContent = Math.round(state.tempF) + '°F';
  document.getElementById('chi-condition').textContent = state.condition;
  document.getElementById('chi-local-time').textContent = state.timeLabel;
  document.getElementById('chi-outfit-label').textContent = resolved.outfitLabel;
  document.getElementById('chi-time-phase').textContent = resolved.phase;
  document.getElementById('chi-feels-like').textContent = 'Feels ' + Math.round(state.feelsLikeF) + '°F · Wind ' + Math.round(state.windMph) + ' mph';

  const activeDir = lakefrontTrailState.holdDir !== 0 ? (lakefrontTrailState.dir = lakefrontTrailState.holdDir) : lakefrontTrailState.autoWalk ? lakefrontTrailState.dir : 0;
  if (activeDir !== 0) {
    lakefrontTrailState.scrollX += activeDir * (lakefrontTrailState.holdDir !== 0 ? 52 : 28) * dt;
    lakefrontTrailState.walkPhase += dt * (lakefrontTrailState.holdDir !== 0 ? 13 : 8.5);
  }

  const stride = activeDir !== 0 ? Math.round(Math.sin(lakefrontTrailState.walkPhase) * 3) : 0;
  const armSwing = activeDir !== 0 ? Math.round(Math.cos(lakefrontTrailState.walkPhase) * 3) : 0;
  const bob = activeDir !== 0 ? Math.abs(Math.round(Math.sin(lakefrontTrailState.walkPhase))) : Math.floor(nowMs / 550) % 2;

  const loopPos = ((lakefrontTrailState.scrollX % LAKEFRONT_LOOP_LEN) + LAKEFRONT_LOOP_LEN) % LAKEFRONT_LOOP_LEN;
  const miles = Math.abs(lakefrontTrailState.scrollX) / 160;
  let nearest = LAKEFRONT_LANDMARKS[0], minDist = Infinity;
  LAKEFRONT_LANDMARKS.forEach((lm) => {
    let d = Math.abs(loopPos - lm.worldX);
    if (d > LAKEFRONT_LOOP_LEN / 2) d = LAKEFRONT_LOOP_LEN - d;
    if (d < minDist) { minDist = d; nearest = lm; }
  });
  document.getElementById('chi-trail-milestone').textContent = nearest.label + ' · ' + miles.toFixed(1) + ' mi';

  const key = Math.floor(Math.abs(lakefrontTrailState.scrollX) / LAKEFRONT_LOOP_LEN) + '-' + nearest.id;
  if (minDist < 42 && key !== lakefrontTrailState.lastTriggeredKey) {
    lakefrontTrailState.lastTriggeredKey = key;
    lakefrontTrailState.activeBanner = { title: nearest.banner, tag: nearest.tag, startedAt: nowMs, duration: 3400 };
  }

  const popup = document.getElementById('chi-landmark-popup');
  if (lakefrontTrailState.activeBanner && nowMs - lakefrontTrailState.activeBanner.startedAt < lakefrontTrailState.activeBanner.duration) {
    document.getElementById('chi-landmark-popup-tag').textContent = lakefrontTrailState.activeBanner.tag;
    document.getElementById('chi-landmark-popup-title').textContent = lakefrontTrailState.activeBanner.title;
    popup.style.opacity = '1'; popup.style.transform = 'translate(-50%, 0px) scale(1)';
  } else {
    popup.style.opacity = '0'; popup.style.transform = 'translate(-50%, -6px) scale(0.96)';
  }

  let skyTop = '#38BDF8', skyBottom = '#BAE6FD', lakeColor = '#0284C7', windowLit = false;
  if (resolved.phase === 'Night') { skyTop = '#090D16'; skyBottom = '#1E293B'; lakeColor = '#0F172A'; windowLit = true; }
  else if (resolved.phase === 'Dusk') { skyTop = '#312E81'; skyBottom = '#F97316'; lakeColor = '#1E3A8A'; windowLit = true; }
  else if (resolved.phase === 'Morning') { skyTop = '#0284C7'; skyBottom = '#FDE68A'; lakeColor = '#0369A1'; }
  if (['Cloudy','Rain','Snow'].includes(state.condition) && resolved.phase !== 'Night') { skyTop = '#475569'; skyBottom = '#94A3B8'; lakeColor = '#334155'; }

  const grad = ctx.createLinearGradient(0, 0, 0, 95);
  grad.addColorStop(0, skyTop); grad.addColorStop(1, skyBottom);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, 95);

  if (resolved.phase === 'Night') {
    ctx.fillStyle = '#F8FAFC';
    [[18,12],[44,24],[75,10],[112,18],[148,9],[176,22],[190,11]].forEach((p,i) => { if ((Math.floor(nowMs/650)+i)%4!==0) ctx.fillRect(p[0],p[1],1,1); });
    ctx.fillStyle = '#FEF08A'; ctx.fillRect(166,14,9,9);
    ctx.fillStyle = skyTop; ctx.fillRect(169,13,7,7);
  } else if (state.condition === 'Clear') {
    ctx.fillStyle = resolved.phase === 'Dusk' ? '#FB923C' : '#FDE047';
    ctx.fillRect(162, resolved.phase === 'Dusk' ? 42 : 16, 12, 12);
  }

  const farShift = Math.floor(lakefrontTrailState.scrollX * 0.25);
  [{x:8,w:22,h:44,c:'#1E293B'},{x:42,w:18,h:36,c:'#334155'},{x:96,w:24,h:48,c:'#1E293B'},{x:132,w:20,h:40,c:'#334155'},{x:168,w:26,h:46,c:'#1E293B'},{x:204,w:22,h:35,c:'#334155'}].forEach((b) => {
    const bx = (((b.x - farShift) % 240) + 240) % 240 - 20, by = 92 - b.h;
    ctx.fillStyle = b.c; ctx.fillRect(bx, by, b.w, b.h);
    if (windowLit) { ctx.fillStyle = '#FDE047'; for (let wy=by+4; wy<88; wy+=6) for (let wx=bx+3; wx<bx+b.w-4; wx+=5) if ((wx+wy)%3!==0) ctx.fillRect(wx,wy,2,2); }
  });

  LAKEFRONT_LANDMARKS.forEach((lm) => {
    let relX = lm.worldX - loopPos;
    if (relX > LAKEFRONT_LOOP_LEN / 2) relX -= LAKEFRONT_LOOP_LEN;
    if (relX < -LAKEFRONT_LOOP_LEN / 2) relX += LAKEFRONT_LOOP_LEN;
    const sx = Math.round(100 + relX * 1.1);
    if (sx < -45 || sx > W + 45) return;
    if (lm.id === 'hancock') {
      const hx = sx - 14; ctx.fillStyle = '#0F172A';
      for (let r=0; r<66; r++) { const ins=Math.floor(r/14); ctx.fillRect(hx+ins,92-r,28-ins*2,1); }
      ctx.fillStyle = '#94A3B8'; ctx.fillRect(hx+8,15,1,12); ctx.fillRect(hx+19,15,1,12);
      if (Math.floor(nowMs/500)%2===0) { ctx.fillStyle='#EF4444'; ctx.fillRect(hx+8,14,1,1); ctx.fillRect(hx+19,14,1,1); }
      ctx.fillStyle = '#64748B'; for (let i=0;i<16;i++){ ctx.fillRect(hx+5+i,35+i,1,1); ctx.fillRect(hx+21-i,35+i,1,1); ctx.fillRect(hx+4+i,59+i,1,1); ctx.fillRect(hx+22-i,59+i,1,1); }
    } else if (lm.id === 'oak-beach') {
      ctx.fillStyle = state.condition==='Snow'?'#F1F5F9':'#FDE68A'; ctx.fillRect(sx-20,89,40,4);
      ctx.fillStyle='#F8FAFC'; ctx.fillRect(sx-12,81,1,8); ctx.fillRect(sx-7,81,1,8); ctx.fillRect(sx-13,81,8,3);
      ctx.fillStyle='#DC2626'; ctx.fillRect(sx-13,79,8,2);
      ctx.fillStyle='#78350F'; ctx.fillRect(sx+6,80,1,9); ctx.fillStyle='#0284C7'; ctx.fillRect(sx+1,77,11,3);
    } else if (lm.id === 'chess-pavilion') {
      ctx.fillStyle='#CBD5E1'; ctx.fillRect(sx-16,76,32,3); ctx.fillRect(sx-14,74,28,2);
      ctx.fillStyle='#64748B'; ctx.fillRect(sx-10,79,2,13); ctx.fillRect(sx+8,79,2,13);
    } else if (lm.id === 'north-ave') {
      ctx.fillStyle='#F8FAFC'; ctx.fillRect(sx-22,81,44,11); ctx.fillRect(sx-15,75,30,6);
      ctx.fillStyle='#0284C7'; ctx.fillRect(sx-23,80,46,2); ctx.fillRect(sx-16,74,32,2);
    } else if (lm.id === 'lincoln-park') {
      ctx.fillStyle='#065F46'; ctx.fillRect(sx-18,82,36,10);
      ctx.fillStyle='#A7F3D0'; ctx.fillRect(sx-15,78,30,5); ctx.fillRect(sx-10,73,20,5); ctx.fillRect(sx-5,69,10,4);
    } else if (lm.id === 'fullerton') {
      ctx.fillStyle='#E7E5E4'; ctx.fillRect(sx-20,77,40,3);
      ctx.fillStyle='#D6D3D1'; for (let cx=sx-17; cx<=sx+15; cx+=6) ctx.fillRect(cx,80,2,12);
    }
  });

  ctx.fillStyle = lakeColor; ctx.fillRect(0, 92, W, 16);
  const ws = Math.floor(nowMs/260)%12; ctx.fillStyle='rgba(255,255,255,0.22)';
  for (let wx=4; wx<W; wx+=18) { ctx.fillRect((wx+ws)%W,96,6,1); ctx.fillRect((wx+9-ws+W)%W,102,5,1); }
  ctx.fillStyle = state.condition==='Snow'?'#E2E8F0':resolved.phase==='Night'?'#14532D':'#16A34A'; ctx.fillRect(0,108,W,8);
  ctx.fillStyle = state.condition==='Snow'?'#64748B':'#334155'; ctx.fillRect(0,116,W,34);
  const ns = Math.floor(lakefrontTrailState.scrollX*1.1); ctx.fillStyle='#FACC15';
  for (let dx=-20; dx<W+20; dx+=22) ctx.fillRect((((dx-ns)%(W+40))+(W+40))%(W+40)-20,132,10,1);

  const cx=94, cy=91+bob, f=lakefrontTrailState.dir;
  ctx.fillStyle='rgba(0,0,0,0.38)'; ctx.fillRect(cx-1,132,16,2);
  ctx.fillStyle='#D6D3D1'; ctx.fillRect(cx+2+stride,cy+25,4,12); ctx.fillRect(cx+8-stride,cy+25,4,12);
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(cx+2+stride,cy+37,5,2); ctx.fillRect(cx+8-stride,cy+37,5,2);
  const tMain = resolved.outfitCode==='freezing'?'#1E293B':resolved.outfitCode==='chilly'?'#B45309':resolved.outfitCode==='warm'?'#E7E5E4':resolved.outfitCode==='rain'?'#0F766E':'#27272A';
  ctx.fillStyle=tMain; ctx.fillRect(cx+1,cy+12,12,13);
  if (resolved.outfitCode==='freezing') { ctx.fillStyle='#EA580C'; ctx.fillRect(cx+1,cy+11,12,3); }
  ctx.fillStyle='#D99B72'; ctx.fillRect(cx+2,cy+2,10,8);
  ctx.fillStyle=resolved.outfitCode==='freezing'?'#9A3412':'#18181B'; ctx.fillRect(cx+2,cy-1,10,4);
  ctx.fillStyle='#18181B'; ctx.fillRect(f>0?cx+9:cx+4,cy+5,1,2);
  ctx.fillStyle=tMain; ctx.fillRect(f>0?cx+5+armSwing:cx+6+armSwing,cy+13,3,8);
  if (resolved.outfitCode==='rain') { ctx.fillStyle='#CBD5E1'; ctx.fillRect(cx+7,cy-10,1,22); ctx.fillStyle='#1E293B'; ctx.fillRect(cx-3,cy-13,21,3); }

  if (state.condition==='Snow'||state.condition==='Rain') {
    weatherParticles.forEach((p)=>{
      p.y+=state.condition==='Snow'?p.speed*0.7:p.speed*2.4; p.x-=0.3;
      if(p.y>H){p.y=0;p.x=Math.random()*W;} if(p.x<0)p.x=W;
      ctx.fillStyle=state.condition==='Snow'?'#FFFFFF':'#93C5FD';
      ctx.fillRect(Math.floor(p.x),Math.floor(p.y),state.condition==='Snow'?2:1,state.condition==='Snow'?2:4);
    });
  }
}

// Upgraded Whiteboard Engine
const NOTE_THEMES = {
  cream: 'bg-amber-50 text-stone-900 border border-amber-200',
  sage: 'bg-emerald-50 text-stone-900 border border-emerald-200',
  sky: 'bg-sky-50 text-stone-900 border border-sky-200',
  blush: 'bg-orange-50 text-stone-900 border border-orange-200',
};
const DEFAULT_WB_NOTES = [
  { id: 'n1', author: 'Ronak', text: 'Welcome! Drop a Chicago coffee spot rec or say hello.', theme: 'cream', x: 30, y: 30, rot: -1.5 },
  { id: 'n2', author: 'Maya · Loop', text: 'Morning Cortado + Oak Street Beach walk is unbeatable.', theme: 'sage', x: 270, y: 60, rot: 1.5 },
];
const DEFAULT_WB_STICKERS = [{ id: 's1', emoji: '☕', x: 200, y: 230 }, { id: 's2', emoji: '🏙️', x: 430, y: 210 }];
let wbMode = 'note', wbNotes = [], wbStickers = [], wbMarkerColor = '#FB923C', wbIsDrawing = false, wbCanvas = null, wbCtx = null;

function saveWhiteboardData() { try { localStorage.setItem('cole-wb-notes', JSON.stringify(wbNotes)); localStorage.setItem('cole-wb-stickers', JSON.stringify(wbStickers)); } catch(e){} }
function loadList(k, fb) { try { const r=JSON.parse(localStorage.getItem(k)); return Array.isArray(r)?r:fb.map(x=>({...x})); } catch(e){ return fb.map(x=>({...x})); } }

function setWhiteboardMode(mode) {
  wbMode = mode;
  ['note','sticker','draw'].forEach((m) => {
    const b = document.getElementById('wb-mode-'+m), p = document.getElementById('wb-panel-'+m);
    if (b) b.className = m===mode ? 'px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-black transition' : 'px-3.5 py-1.5 rounded-full text-xs font-semibold text-zinc-400 hover:text-white transition';
    if (p) { p.classList.toggle('hidden', m!==mode); if (m!=='note') p.classList.toggle('flex', m===mode); }
  });
  const layer = document.getElementById('whiteboard-items-layer');
  if (wbCanvas && layer) { wbCanvas.style.pointerEvents = mode==='draw'?'auto':'none'; wbCanvas.style.cursor = mode==='draw'?'crosshair':'default'; layer.style.pointerEvents = mode==='draw'?'none':'auto'; }
}

function makeDraggable(el, item) {
  let sx=0, sy=0, ox=0, oy=0;
  const down = (e) => { if (wbMode==='draw') return; e.preventDefault(); el.classList.add('dragging'); const pt=e.touches?e.touches[0]:e; sx=pt.clientX; sy=pt.clientY; ox=parseFloat(el.style.left)||item.x; oy=parseFloat(el.style.top)||item.y; document.addEventListener('mousemove',move); document.addEventListener('mouseup',up); document.addEventListener('touchmove',move,{passive:false}); document.addEventListener('touchend',up); };
  const move = (e) => { e.preventDefault(); const pt=e.touches?e.touches[0]:e; const st=document.getElementById('whiteboard-stage'); item.x=Math.max(8,Math.min((st?st.clientWidth-el.offsetWidth-8:500),ox+pt.clientX-sx)); item.y=Math.max(8,Math.min((st?st.clientHeight-el.offsetHeight-8:350),oy+pt.clientY-sy)); el.style.left=item.x+'px'; el.style.top=item.y+'px'; };
  const up = () => { el.classList.remove('dragging'); saveWhiteboardData(); document.removeEventListener('mousemove',move); document.removeEventListener('mouseup',up); document.removeEventListener('touchmove',move); document.removeEventListener('touchend',up); };
  el.addEventListener('mousedown',down); el.addEventListener('touchstart',down,{passive:false});
}

function renderWhiteboardItems() {
  const c = document.getElementById('whiteboard-items-layer'); if (!c) return; c.innerHTML = '';
  wbNotes.forEach((n) => {
    const d = document.createElement('div'); d.className = 'sticky-note ' + (NOTE_THEMES[n.theme]||NOTE_THEMES.cream);
    d.style.left = n.x+'px'; d.style.top = n.y+'px'; d.style.transform = `rotate(${n.rot||0}deg)`;
    d.innerHTML = `<p class="text-xs sm:text-sm leading-snug mb-2"></p><p class="text-[11px] font-mono opacity-75"></p>`;
    d.children[0].textContent = n.text; d.children[1].textContent = '— ' + (n.author||'Guest');
    d.addEventListener('dblclick', () => { wbNotes = wbNotes.filter(x=>x.id!==n.id); saveWhiteboardData(); renderWhiteboardItems(); });
    makeDraggable(d, n); c.appendChild(d);
  });
  wbStickers.forEach((s) => {
    const d = document.createElement('div'); d.className = 'wb-sticker'; d.style.left = s.x+'px'; d.style.top = s.y+'px'; d.textContent = s.emoji;
    d.addEventListener('dblclick', () => { wbStickers = wbStickers.filter(x=>x.id!==s.id); saveWhiteboardData(); renderWhiteboardItems(); });
    makeDraggable(d, s); c.appendChild(d);
  });
}

function handleAddStickyNote(e) {
  e.preventDefault();
  const a=document.getElementById('wb-note-author'), t=document.getElementById('wb-note-text'), th=document.getElementById('wb-note-theme');
  if (!t.value.trim()) return;
  wbNotes.push({ id:'n-'+Date.now(), author:a.value.trim()||'Guest', text:t.value.trim(), theme:th.value, x:30+Math.floor(Math.random()*200), y:30+Math.floor(Math.random()*160), rot:Number(((Math.random()-0.5)*4).toFixed(1)) });
  t.value=''; saveWhiteboardData(); renderWhiteboardItems();
}
function addStickerToBoard(emoji) { wbStickers.push({ id:'s-'+Date.now(), emoji, x:40+Math.floor(Math.random()*260), y:50+Math.floor(Math.random()*180) }); saveWhiteboardData(); renderWhiteboardItems(); }
function setMarkerColor(hex) { wbMarkerColor = hex; }
function clearWhiteboardInk() { if (wbCanvas&&wbCtx) wbCtx.clearRect(0,0,wbCanvas.width,wbCanvas.height); }
function resetWhiteboard() { wbNotes=DEFAULT_WB_NOTES.map(x=>({...x})); wbStickers=DEFAULT_WB_STICKERS.map(x=>({...x})); saveWhiteboardData(); clearWhiteboardInk(); renderWhiteboardItems(); }
function resizeWhiteboardCanvas() { const st=document.getElementById('whiteboard-stage'); if(!st||!wbCanvas) return; wbCanvas.width=st.clientWidth||700; wbCanvas.height=st.clientHeight||440; }

function initColeApps() {
  applySavedColeTheme();
  switchSplit('ppla');
  const lb=document.getElementById('chi-walk-left'), rb=document.getElementById('chi-walk-right');
  const bind=(b,d)=>{ if(!b)return; const s=(e)=>{e.preventDefault();lakefrontTrailState.holdDir=d;lakefrontTrailState.dir=d;}; const end=()=>{if(lakefrontTrailState.holdDir===d)lakefrontTrailState.holdDir=0;}; b.addEventListener('mousedown',s); b.addEventListener('touchstart',s,{passive:false}); b.addEventListener('mouseup',end); b.addEventListener('mouseleave',end); b.addEventListener('touchend',end); };
  bind(lb,-1); bind(rb,1);
  fetchGoldCoastWeather(); setInterval(fetchGoldCoastWeather, 600000);
  (function loop(){ renderChicagoPixelScene(); requestAnimationFrame(loop); })();

  wbNotes=loadList('cole-wb-notes',DEFAULT_WB_NOTES); wbStickers=loadList('cole-wb-stickers',DEFAULT_WB_STICKERS);
  wbCanvas=document.getElementById('whiteboard-draw-canvas');
  if (wbCanvas) {
    wbCtx=wbCanvas.getContext('2d'); resizeWhiteboardCanvas();
    const pt=(e)=>{ const r=wbCanvas.getBoundingClientRect(), p=e.touches?e.touches[0]:e; return {x:p.clientX-r.left,y:p.clientY-r.top}; };
    const st=(e)=>{ if(wbMode!=='draw')return; e.preventDefault(); wbIsDrawing=true; const p=pt(e); wbCtx.beginPath(); wbCtx.moveTo(p.x,p.y); wbCtx.strokeStyle=wbMarkerColor; wbCtx.lineWidth=3; wbCtx.lineCap='round'; };
    const mv=(e)=>{ if(!wbIsDrawing||wbMode!=='draw')return; e.preventDefault(); const p=pt(e); wbCtx.lineTo(p.x,p.y); wbCtx.stroke(); };
    const en=()=>{ wbIsDrawing=false; };
    wbCanvas.addEventListener('mousedown',st); wbCanvas.addEventListener('mousemove',mv); window.addEventListener('mouseup',en);
    wbCanvas.addEventListener('touchstart',st,{passive:false}); wbCanvas.addEventListener('touchmove',mv,{passive:false}); window.addEventListener('touchend',en);
  }
  renderWhiteboardItems(); setWhiteboardMode('note');
  window.addEventListener('resize', resizeWhiteboardCanvas);
}

function copyEmail(id) {
  const el = document.createElement('input');
  el.value = 'ronakbosamia@gmail.com';
  document.body.appendChild(el);
  el.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(el);
  const btn = document.getElementById(id);
  if (btn) {
    const prev = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => { btn.textContent = prev; }, 1800);
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initColeApps);
else initColeApps();