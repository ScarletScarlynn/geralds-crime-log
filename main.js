const canvas = document.getElementById('geraldCanvas');
const ctx = canvas.getContext('2d');

let wobbleActive = false;
let wobbleStart = null;
let wobbleFrame = null;
const WOBBLE_DURATION = 600;

function drawGerald(offsetX = 0, wobbleRot = 0) {
  ctx.clearRect(0, 0, 400, 300);
  ctx.save();
  ctx.translate(200 + offsetX, 220);
  ctx.rotate(wobbleRot);
  ctx.translate(-200, -220);

  // body
  ctx.fillStyle = '#d97745';
  ctx.beginPath();
  ctx.ellipse(200, 220, 60, 70, 0, 0, Math.PI * 2);
  ctx.fill();

  // head
  ctx.beginPath();
  ctx.ellipse(200, 140, 55, 50, 0, 0, Math.PI * 2);
  ctx.fill();

  // ears
  ctx.beginPath();
  ctx.moveTo(160, 100);
  ctx.lineTo(140, 60);
  ctx.lineTo(185, 95);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(240, 100);
  ctx.lineTo(260, 60);
  ctx.lineTo(215, 95);
  ctx.fill();

  // white muzzle
  ctx.fillStyle = '#f8e8d0';
  ctx.beginPath();
  ctx.ellipse(200, 155, 30, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // eyes deadpan
  ctx.fillStyle = '#2c2c2c';
  ctx.beginPath();
  ctx.arc(182, 135, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(218, 135, 5, 0, Math.PI * 2);
  ctx.fill();

  // half-lidded eyelids
  ctx.strokeStyle = '#2c2c2c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(176, 132);
  ctx.lineTo(188, 132);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(212, 132);
  ctx.lineTo(224, 132);
  ctx.stroke();

  // nose
  ctx.fillStyle = '#3a2c1f';
  ctx.beginPath();
  ctx.arc(200, 148, 4, 0, Math.PI * 2);
  ctx.fill();

  // mouth straight line
  ctx.strokeStyle = '#3a2c1f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(195, 158);
  ctx.lineTo(205, 158);
  ctx.stroke();

  // whiskers
  ctx.beginPath();
  ctx.moveTo(168, 150);
  ctx.lineTo(140, 145);
  ctx.moveTo(168, 157);
  ctx.lineTo(140, 160);
  ctx.moveTo(232, 150);
  ctx.lineTo(260, 145);
  ctx.moveTo(232, 157);
  ctx.lineTo(260, 160);
  ctx.stroke();

  // case file
  ctx.fillStyle = '#d9c9a3';
  ctx.fillRect(150, 200, 60, 45);
  ctx.strokeStyle = '#3a2c1f';
  ctx.lineWidth = 2;
  ctx.strokeRect(150, 200, 60, 45);
  ctx.beginPath();
  ctx.moveTo(160, 215);
  ctx.lineTo(200, 215);
  ctx.moveTo(160, 225);
  ctx.lineTo(200, 225);
  ctx.stroke();

  // arm/paw holding file
  ctx.fillStyle = '#d97745';
  ctx.beginPath();
  ctx.ellipse(155, 210, 12, 15, -0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function fitCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = 400 * dpr;
  canvas.height = 300 * dpr;
  canvas.style.width = '100%';
  canvas.style.height = 'auto';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawGerald(0, 0);
}

window.addEventListener('resize', fitCanvas);

function startWobble() {
  if (wobbleFrame !== null) cancelAnimationFrame(wobbleFrame);
  wobbleActive = true;
  wobbleStart = performance.now();
  wobbleFrame = requestAnimationFrame(animateWobble);
}

function animateWobble(now) {
  if (!wobbleActive) {
    wobbleFrame = null;
    return;
  }
  const elapsed = now - wobbleStart;
  const progress = elapsed / WOBBLE_DURATION;
  if (progress < 1) {
    const dampen = 1 - progress;
    const offsetX = Math.sin(progress * Math.PI * 4) * 10 * dampen;
    const wobbleRot = Math.sin(progress * Math.PI * 6) * 0.08 * dampen;
    drawGerald(offsetX, wobbleRot);
    wobbleFrame = requestAnimationFrame(animateWobble);
  } else {
    wobbleActive = false;
    wobbleFrame = null;
    drawGerald(0, 0);
  }
}

let audioCtx = null;
function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playBlip(severity) {
  const actx = getAudioContext();
  if (actx.state === 'suspended') actx.resume();
  const osc = actx.createOscillator();
  const gain = actx.createGain();
  osc.type = 'square';
  let freq = 520;
  let dur = 0.1;
  let vol = 0.1;
  if (severity === 'high') {
    freq = 220;
    dur = 0.25;
    vol = 0.2;
  } else if (severity === 'medium') {
    freq = 330;
    dur = 0.18;
    vol = 0.15;
  }
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, actx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + dur);
  osc.connect(gain).connect(actx.destination);
  osc.start();
  osc.stop(actx.currentTime + dur);
}

function computeSeverity(text) {
  const trimmed = text.trim();
  if (trimmed.length > 40) return 'high';
  if (trimmed.length > 15) return 'medium';
  return 'low';
}

let crimes = [];
let nextCaseNumber = 1;

const crimeList = document.getElementById('crimeList');
const jarCountEl = document.getElementById('jarCount');
const crimeInput = document.getElementById('crimeInput');
const emptyState = document.getElementById('emptyState');
const resetBtn = document.getElementById('resetLogBtn');

function getBadge(title) {
  const lower = title.toLowerCase();
  if (lower.includes('mug') || lower.includes('coffee') || lower.includes('drink')) return 'Mug Shot';
  if (lower.includes('sofa') || lower.includes('couch')) return 'Couch Criminal';
  if (lower.includes('plant') || lower.includes('leaf')) return 'Plant Perp';
  if (lower.includes('blanket')) return 'Blanket Bandit';
  if (lower.includes('snack') || lower.includes('food') || lower.includes('pizza')) return 'Snack Thief';
  if (lower.includes('water') || lower.includes('sink') || lower.includes('shower')) return 'Wet Bandit';
  return 'Suspicious';
}

function createCrimeCard(crime) {
  const li = document.createElement('li');
  li.className = 'crime-card bob-in';

  const head = document.createElement('header');
  head.className = 'crime-card-head';

  const caseNumber = document.createElement('span');
  caseNumber.className = 'case-number';
  caseNumber.textContent = `Case #${String(crime.caseNumber).padStart(3, '0')}`;

  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = crime.badge;

  const timestamp = document.createElement('time');
  timestamp.className = 'timestamp';
  timestamp.textContent = crime.timestamp;

  head.append(caseNumber, badge, timestamp);

  const p = document.createElement('p');
  p.textContent = crime.title;

  li.append(head, p);
  return li;
}

function updateJar(count) {
  jarCountEl.textContent = count;
}

document.getElementById('crimeForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = crimeInput.value.trim();
  if (!title) {
    crimeInput.focus();
    return;
  }

  const severity = computeSeverity(title);
  playBlip(severity);
  startWobble();

  const crime = {
    title,
    badge: getBadge(title),
    caseNumber: nextCaseNumber++,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };

  crimes.unshift(crime);
  crimeList.prepend(createCrimeCard(crime));
  updateJar(crimes.length);
  emptyState.hidden = true;
  crimeInput.value = '';
  crimeInput.focus();
});

canvas.addEventListener('pointerdown', () => {
  document.getElementById('crimeInput').focus();
  startWobble();
});

resetBtn.addEventListener('click', () => {
  crimes = [];
  nextCaseNumber = 1;
  crimeList.innerHTML = '<li class="crime-card" hidden></li>';
  updateJar(0);
  emptyState.hidden = false;
  crimeInput.value = '';
  crimeInput.focus();
});

fitCanvas();
emptyState.hidden = crimes.length > 0;