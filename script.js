const $ = s => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600); };

/* ---------- STATE ---------- */
const KEYS = [
  { k: 'water', n: 'Water Network', c: '#22d3ee' },
  { k: 'power', n: 'Power Supply', c: '#ffc83d' },
  { k: 'traffic', n: 'Traffic Flow', c: '#22e58b' },
  { k: 'air', n: 'Air Quality', c: '#8b5cf6' },
  { k: 'emerg', n: 'Emergency Ready', c: '#ff4d6d' }
];
const B = { water: 98, power: 97, traffic: 94, air: 90, emerg: 96 };
const T = { ...B }, S = { ...B };
let sc = null, running = false, minAvg = 100, history = JSON.parse(localStorage.getItem('cn_hist') || '[]');
let weather = null, coords = { lat: 22.5726, lon: 88.3639, name: 'Kolkata' };

const ZONES = [
  { n: 'Zone 1', a: 'Old Market', x: .16, y: .30 }, { n: 'Zone 2', a: 'IT Park', x: .50, y: .22 },
  { n: 'Zone 3', a: 'University', x: .82, y: .32 }, { n: 'Zone 4', a: 'Riverside', x: .30, y: .68 },
  { n: 'Zone 5', a: 'Industrial', x: .64, y: .72 }, { n: 'Zone 6', a: 'Airport', x: .88, y: .78 }
];
const SCN = {
  rain: { n: 'Heavy Rain', e: '🌧️', d: { water: -10, power: -5, traffic: -30, emerg: -8 }, z: [3, 0], title: 'Flood Risk Detected in Zone 4', cause: 'Heavy rainfall + drainage overflow', area: '2.8 km²', pop: '12,000+', acts: ['Open drainage gates', 'Redirect traffic', 'Alert nearby hospitals'] },
  fire: { n: 'Fire', e: '🔥', d: { air: -35, emerg: -14, traffic: -12, water: -8 }, z: [4], title: 'Fire Outbreak in Zone 5', cause: 'Industrial fire, smoke spreading east', area: '1.2 km²', pop: '4,500+', acts: ['Dispatch fire units', 'Close adjacent roads', 'Issue smoke advisory'] },
  pandemic: { n: 'Pandemic', e: '🦠', d: { emerg: -35, traffic: -15, power: -3 }, z: [0, 1, 2, 3, 4, 5], title: 'Outbreak Cluster Detected', cause: 'Rapid rise in infections city-wide', area: 'City-wide', pop: '50,000+', acts: ['Open field hospitals', 'Boost testing sites', 'Advise remote work'] },
  heat: { n: 'Heatwave', e: '☀️', d: { power: -25, water: -14, air: -12, emerg: -6 }, z: [1, 4, 5], title: 'Heatwave Grid Stress', cause: 'Peak cooling demand over supply', area: '14 km²', pop: '90,000+', acts: ['Start load shedding plan', 'Open cooling centres', 'Boost water supply'] },
  quake: { n: 'Earthquake', e: '🌐', d: { power: -28, water: -22, traffic: -35, emerg: -18 }, z: [0, 3, 4], title: 'Earthquake Magnitude 5.6', cause: 'Seismic event, structural damage risk', area: '9 km²', pop: '60,000+', acts: ['Isolate gas and power lines', 'Send rescue teams', 'Inspect bridges'] },
  cyber: { n: 'Cyber Attack', e: '🔒', d: { power: -18, water: -10, traffic: -20, emerg: -10 }, z: [1, 2], title: 'Cyber Intrusion on Control Grid', cause: 'Malicious traffic on SCADA gateway', area: 'Digital', pop: 'All services', acts: ['Isolate affected network', 'Switch to manual control', 'Run forensic scan'] }
};
let chosen = 'rain';

/* ---------- KPI RENDER ---------- */
$('#kpis').innerHTML = KEYS.map(x => `<div class="card kpi"><small>${x.n}</small><div class="big" id="v_${x.k}" style="color:${x.c}">--</div><div class="bar"><i id="b_${x.k}" style="background:${x.c}"></i></div></div>`).join('');
$('#infra').innerHTML = [['Water supply', 'water', '#22d3ee'], ['Power grid', 'power', '#ffc83d'], ['Road network', 'traffic', '#22e58b'], ['Emergency services', 'emerg', '#ff4d6d']].map(a => `<div class="row"><span>${a[0]}</span><b id="i_${a[1]}"></b></div><div class="kpi"><div class="bar"><i id="ib_${a[1]}" style="background:${a[2]}"></i></div></div>`).join('');
function renderKpis() {
  KEYS.forEach(x => {
    const v = Math.round(S[x.k]);
    $('#v_' + x.k).textContent = v + '%';
    $('#b_' + x.k).style.width = v + '%';
    if ($('#i_' + x.k)) { $('#i_' + x.k).textContent = v + '%'; $('#ib_' + x.k).style.width = v + '%'; }
  });
  $('#v_air').textContent = S.air > 80 ? 'Good' : S.air > 55 ? 'Fair' : 'Poor';
}
setInterval(() => {
  KEYS.forEach(x => { S[x.k] = clamp(S[x.k] + (T[x.k] - S[x.k]) * .18 + (Math.random() - .5) * .6, 5, 100); });
  if (running) minAvg = Math.min(minAvg, KEYS.reduce((a, x) => a + S[x.k], 0) / 5);
  renderKpis(); renderZones(); 
}, 1000);

/* ---------- CLOCK ---------- */
setInterval(() => { $('#clock').textContent = 'Live ' + new Date().toLocaleString('en-GB'); }, 1000);

/* ---------- ZONES ---------- */
function zStatus(i) {
  if (!sc || !SCN[sc].z.includes(i)) return 0;
  return SCN[sc].z[0] === i || SCN[sc].z.length > 3 ? 2 : 1;
}
const SC = [['Normal', '#22e58b'], ['Warning', '#ffc83d'], ['Alert', '#ff4d6d']];
function renderZones() {
  const f = $('#zoneSearch').value.toLowerCase();
  $('#zoneBody').innerHTML = ZONES.map((z, i) => ({ z, i })).filter(o => (o.z.n + o.z.a).toLowerCase().includes(f))
    .map(o => `<tr><td>${o.z.n}</td><td>${o.z.a}</td><td><i class="dot" style="background:${SC[zStatus(o.i)][1]}"></i>${SC[zStatus(o.i)][0]}</td></tr>`).join('') || '<tr><td colspan="3">No zone found</td></tr>';
}
$('#zoneSearch').oninput = renderZones;

/* ---------- SIMULATION ---------- */
$('#sims').innerHTML = Object.entries(SCN).map(([k, s]) => `<button data-k="${k}" class="${k === chosen ? 'act' : ''}"><span>${s.e}</span>${s.n}</button>`).join('');
$('#sims').onclick = e => { const b = e.target.closest('button'); if (!b || running) return; chosen = b.dataset.k; document.querySelectorAll('#sims button').forEach(x => x.classList.toggle('act', x === b)); };

function say(t) { const p = document.createElement('p'); p.textContent = t; $('#simOut').appendChild(p); $('#simOut').scrollTop = 1e5; }
function startSim(k = chosen) {
  if (running) return toast('A simulation is already running');
  const s = SCN[k]; sc = k; running = true; minAvg = 100; shake = k === 'quake' ? 40 : 0;
  Object.keys(s.d).forEach(m => T[m] = clamp(B[m] + s.d[m], 5, 100));
  $('#simOut').innerHTML = ''; say('▶ ' + s.n + ' scenario started');
  $('#startBtn').disabled = true;
  $('#alertBox').classList.add('on');
  $('#alertBody').innerHTML = `<h4 style="color:var(--bad)">⚠ ${s.title}</h4><div class="row"><span>Cause</span><b style="text-align:right">${s.cause}</b></div><div class="row"><span>Affected area</span><b>${s.area}</b></div><div class="row"><span>Est. impact</span><b>${s.pop}</b></div><div class="tag" style="margin-top:8px">Recommended actions</div><ul>${s.acts.map(a => `<li>${a}</li>`).join('')}</ul>`;
  s.acts.forEach((a, i) => setTimeout(() => running && say('✔ ' + a), 3000 + i * 2800));
  setTimeout(endSim, 14000);
  toast(s.e + ' ' + s.n + ' simulation running');
  document.getElementById('map-sec').scrollIntoView({ behavior: 'smooth' });
}
function endSim() {
  const score = Math.round(minAvg), k = sc;
  Object.assign(T, B); running = false; sc = null; shake = 0;
  $('#alertBox').classList.remove('on');
  $('#alertBody').innerHTML = '<h4 style="color:var(--ok)">All systems normal</h4><div class="tag">Services recovered after the last simulation.</div>';
  say('✅ Recovery complete. Resilience score: ' + score + '/100');
  $('#startBtn').disabled = false;
  history.unshift({ t: new Date().toLocaleTimeString(), s: SCN[k].n, sc: score });
  history = history.slice(0, 30); localStorage.setItem('cn_hist', JSON.stringify(history)); renderHist();
}
function renderHist() { $('#hist').innerHTML = history.map(h => `<tr><td>${h.t}</td><td>${h.s}</td><td>${h.sc}</td></tr>`).join('') || '<tr><td colspan="3">No runs yet</td></tr>'; }
$('#startBtn').onclick = () => startSim();
$('#csvBtn').onclick = () => download('simulation_history.csv', 'Time,Scenario,Score\n' + history.map(h => `${h.t},${h.s},${h.sc}`).join('\n'), 'text/csv');
function download(n, c, t) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([c], { type: t })); a.download = n; a.click(); }
$('#reportBtn').onclick = () => download('citynexus_report.txt', `CityNexus Report - ${coords.name}\n${new Date().toLocaleString()}\n\n` + KEYS.map(x => `${x.n}: ${Math.round(S[x.k])}%`).join('\n') + `\n\nSimulations run: ${history.length}\n`, 'text/plain');

/* ---------- LIVE DATA (Open-Meteo) ---------- */
async function loadCity(name) {
  try {
    const g = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`)).json();
    if (!g.results) return toast('City not found. Check the spelling.');
    const r = g.results[0]; coords = { lat: r.latitude, lon: r.longitude, name: r.name + ', ' + (r.country || '') };
  } catch (e) { toast('Offline: showing last known data'); }
  const { lat, lon } = coords;
  try {
    const [w, a] = await Promise.all([
      fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation,weather_code&hourly=temperature_2m,precipitation_probability,wind_speed_10m&forecast_days=2&timezone=auto`).then(r => r.json()),
      fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,pm2_5`).then(r => r.json())
    ]);
    weather = { w, a }; applyLive();
  } catch (e) { $('#liveText').textContent = 'Could not load live data. Check your connection and press Load.'; }
}
function applyLive() {
  const c = weather.w.current, aq = weather.a.current, h = weather.w.hourly;
  const aqi = aq.us_aqi ?? 50, label = aqi <= 50 ? 'Good' : aqi <= 100 ? 'Moderate' : aqi <= 150 ? 'unhealthy for sensitive people; consider a mask' : 'Unhealthy';
  B.air = clamp(Math.round(100 - aqi * .35), 20, 100); if (!running) T.air = B.air;
  $('#wx').innerHTML = `<b>${Math.round(c.temperature_2m)}°C</b> ${coords.name}<br>Humidity ${c.relative_humidity_2m}% · Wind ${c.wind_speed_10m} km/h<br>Rain ${c.precipitation} mm · AQI ${aqi}`;
  $('#liveText').textContent = `${coords.name}: ${c.temperature_2m}°C, humidity ${c.relative_humidity_2m}%, wind ${c.wind_speed_10m} km/h, rain ${c.precipitation} mm. US AQI ${aqi}, PM2.5 ${aq.pm2_5} µg/m³. Air is ${label}.`;
  const now = new Date(c.time).getTime(); let s = h.time.findIndex(t => new Date(t).getTime() >= now); if (s < 0) s = 0;
  $('#hourly').innerHTML = h.time.slice(s, s + 8).map((t, i) => `<tr><td>${t.slice(11)}</td><td>${h.temperature_2m[s + i]}°C</td><td>${h.precipitation_probability[s + i]}%</td><td>${h.wind_speed_10m[s + i]} km/h</td></tr>`).join('');
  const temps = h.temperature_2m.slice(s, s + 24), rain = h.precipitation_probability.slice(s, s + 24);
  drawChart(temps, rain);
  $('#fc').innerHTML = [1, 2, 3, 4, 5, 6].map(i => { const t = h.temperature_2m[s + i]; const mw = Math.round(300 + Math.max(0, t - 18) * 14 + Math.random() * 30); const hr = (new Date(h.time[s + i]).getHours()); const tr = hr >= 8 && hr <= 10 || hr >= 17 && hr <= 20 ? 'Heavy' : hr >= 11 && hr <= 16 ? 'Medium' : 'Light'; return `<tr><td>${String(hr).padStart(2, '0')}:00</td><td>${mw}</td><td>${tr}</td></tr>`; }).join('');
  toast('Live data loaded for ' + coords.name);
}
function drawChart(temps, rain) {
  const cv = $('#chart'), dpr = devicePixelRatio || 1, w = cv.clientWidth, h = 190; cv.width = w * dpr; cv.height = h * dpr;
  const x = cv.getContext('2d'); x.scale(dpr, dpr); x.clearRect(0, 0, w, h);
  const mn = Math.min(...temps) - 2, mx = Math.max(...temps) + 2, n = temps.length, px = i => 30 + i * (w - 40) / (n - 1), py = v => 10 + (h - 30) * (1 - (v - mn) / (mx - mn));
  x.strokeStyle = '#ffffff18'; x.fillStyle = '#8fa3cf'; x.font = '10px Inter';
  for (let i = 0; i < 4; i++) { const v = mn + (mx - mn) * i / 3, y = py(v); x.beginPath(); x.moveTo(30, y); x.lineTo(w - 10, y); x.stroke(); x.fillText(Math.round(v), 4, y + 3); }
  rain.forEach((r, i) => { x.fillStyle = '#8b5cf655'; const bh = (h - 30) * r / 100; x.fillRect(px(i) - 3, h - 20 - bh, 6, bh); });
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#22d3ee55'); g.addColorStop(1, '#22d3ee00');
  x.beginPath(); temps.forEach((v, i) => i ? x.lineTo(px(i), py(v)) : x.moveTo(px(i), py(v)));
  x.strokeStyle = '#22d3ee'; x.lineWidth = 2.5; x.shadowColor = '#22d3ee'; x.shadowBlur = 10; x.stroke(); x.shadowBlur = 0;
  x.lineTo(px(n - 1), h - 20); x.lineTo(px(0), h - 20); x.fillStyle = g; x.fill();
}
$('#goBtn').onclick = () => loadCity($('#citySearch').value.trim() || 'Kolkata');
$('#citySearch').onkeydown = e => e.key === 'Enter' && $('#goBtn').click();
addEventListener('resize', () => weather && applyLive());

/* ---------- ENERGY / HOSPITAL ---------- */
const mix = [['Solar', 35, '#ffc83d'], ['Wind', 20, '#22d3ee'], ['Thermal', 45, '#ff4d6d']];
$('#mix').innerHTML = mix.map(m => `<div class="row"><span>${m[0]}</span><b id="m_${m[0]}">${m[1]}%</b></div><div class="bar"><i id="mb_${m[0]}" style="width:${m[1]}%;background:${m[2]}"></i></div>`).join('') + '<div class="tag" style="margin-top:10px">Solar share rises at noon and drops at night.</div>';
const hosp = [['Hospital beds free', 43, '#ff4d6d'], ['Ambulances ready', 87, '#8b5cf6'], ['Buses on time', 88, '#22e58b'], ['Metro on time', 95, '#22d3ee']];
$('#hosp').innerHTML = hosp.map(m => `<div class="row"><span>${m[0]}</span><b>${m[1]}%</b></div><div class="kpi" style="padding:0"><div class="bar"><i style="width:${m[1]}%;background:${m[2]}"></i></div></div>`).join('');
setInterval(() => {
  const hr = new Date().getHours(), sol = hr < 6 || hr > 18 ? 3 : Math.round(15 + 35 * Math.sin((hr - 6) / 12 * Math.PI));
  const wind = 15 + Math.round(Math.random() * 10), th = 100 - sol - wind;
  [['Solar', sol], ['Wind', wind], ['Thermal', th]].forEach(([n, v]) => { $('#m_' + n).textContent = v + '%'; $('#mb_' + n).style.width = v + '%'; });
}, 4000);

/* ---------- ASSISTANT ---------- */
function reply(q) {
  q = q.toLowerCase(); const v = k => Math.round(S[k]);
  if (/water/.test(q)) return `Water network is at ${v('water')}%. ${v('water') < 80 ? 'Supply is strained; repair crews are on alert.' : 'Supply is stable.'}`;
  if (/power|electric|energy/.test(q)) return `Power grid is at ${v('power')}%. ${v('power') < 80 ? 'Expect load shedding in some zones.' : 'No outages expected.'}`;
  if (/traffic|road|jam/.test(q)) return `Traffic flow is ${v('traffic')}%. ${v('traffic') < 70 ? 'Heavy congestion; use the metro.' : 'Roads are moving normally.'}`;
  if (/air|aqi|pollut/.test(q)) return weather ? `US AQI in ${coords.name} is ${weather.a.current.us_aqi}, PM2.5 ${weather.a.current.pm2_5} µg/m³.` : 'Air data is still loading.';
  if (/hospital|ambulance|emergen/.test(q)) return `Emergency readiness is ${v('emerg')}%, with 43% hospital beds free and 87% ambulances ready.`;
  if (/weather|rain|temp|hot/.test(q)) return weather ? `${coords.name}: ${weather.w.current.temperature_2m}°C, wind ${weather.w.current.wind_speed_10m} km/h, rain ${weather.w.current.precipitation} mm.` : 'Weather is still loading.';
  if (/zone/.test(q)) return ZONES.map((z, i) => `${z.n} ${z.a}: ${SC[zStatus(i)][0]}`).join('; ');
  if (/summary|status|overall/.test(q)) return `Overall health ${Math.round(KEYS.reduce((a, x) => a + S[x.k], 0) / 5)}%. ${sc ? 'Active scenario: ' + SCN[sc].n + '.' : 'No active incident.'}`;
  return 'I can answer about water, power, traffic, air, hospitals, weather, zones or give a summary.';
}
function ask() { const i = $('#q'), t = i.value.trim(); if (!t) return; const c = $('#chat'); c.insertAdjacentHTML('beforeend', `<div class="me"></div><div class="ai"></div>`); c.children[c.children.length - 2].textContent = t; c.lastChild.textContent = reply(t); c.scrollTop = 1e5; i.value = ''; }
$('#askBtn').onclick = ask; $('#q').onkeydown = e => e.key === 'Enter' && ask();

/* ---------- COMPLAINTS ---------- */
let comps = JSON.parse(localStorage.getItem('cn_c') || '[]');
function renderC() { $('#clist').innerHTML = comps.slice(0, 5).map(c => `<p>🎫 #${c.id} ${c.t} at ${c.l}</p>`).join('') || 'No complaints yet.'; }
$('#cbtn').onclick = () => { const l = $('#cloc').value.trim(); if (!l) return toast('Enter a location first'); comps.unshift({ id: 1000 + comps.length + 1, t: $('#ctype').value, l: l.replace(/[<>]/g, '') }); localStorage.setItem('cn_c', JSON.stringify(comps)); $('#cloc').value = ''; renderC(); toast('Complaint #' + comps[0].id + ' submitted'); };

/* ---------- SETTINGS ---------- */
$('#light').checked = localStorage.getItem('cn_light') === '1'; document.body.classList.toggle('light', $('#light').checked);
$('#light').onchange = e => { document.body.classList.toggle('light', e.target.checked); localStorage.setItem('cn_light', e.target.checked ? 1 : 0); };
setInterval(() => { if ($('#auto').checked && !running) { const ks = Object.keys(SCN); chosen = ks[Math.floor(Math.random() * ks.length)]; startSim(chosen); } }, 45000);

/* ---------- CITY MAP CANVAS ---------- */
const cv = $('#map'), cx = cv.getContext('2d');
let W, H, blocks = [], cars = [], rain = [], shake = 0, tick = 0, pulses = [];
const rnd = (a => () => (a = (a * 9301 + 49297) % 233280) / 233280)(7);
function layout() {
  const dpr = devicePixelRatio || 1; W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cols = 7, rows = 5; blocks = []; cars = [];
  const cw = W / cols, ch = H / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const n = 2 + Math.floor(rnd() * 3);
    for (let k = 0; k < n; k++) blocks.push({ x: i * cw + 10 + rnd() * cw * .45, y: j * ch + 10 + rnd() * ch * .45, w: 14 + rnd() * cw * .3, h: 14 + rnd() * ch * .3, hue: [190, 210, 270, 330][Math.floor(rnd() * 4)], l: rnd() });
  }
  for (let i = 0; i < 46; i++) { const hor = i % 2 === 0; cars.push({ hor, lane: hor ? Math.floor(rnd() * (rows + 1)) * ch : Math.floor(rnd() * (cols + 1)) * cw, p: rnd() * (hor ? W : H), v: (.5 + rnd() * 1.4) * (rnd() > .5 ? 1 : -1), c: ['#ffd36b', '#ff6b8b', '#7be7ff', '#fff'][i % 4] }); }
}
function frame() {
  tick++; const cols = 7, rows = 5, cw = W / cols, ch = H / rows;
  cx.save(); if (shake > 0) { cx.translate((Math.random() - .5) * 8, (Math.random() - .5) * 8); }
  const bg = cx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0a1240'); bg.addColorStop(1, '#050a1c'); cx.fillStyle = bg; cx.fillRect(-10, -10, W + 20, H + 20);
  cx.strokeStyle = '#3b5bdb55'; cx.lineWidth = 8; cx.shadowColor = '#22d3ee'; cx.shadowBlur = 8;
  for (let i = 0; i <= cols; i++) { cx.beginPath(); cx.moveTo(i * cw, 0); cx.lineTo(i * cw, H); cx.stroke(); }
  for (let j = 0; j <= rows; j++) { cx.beginPath(); cx.moveTo(0, j * ch); cx.lineTo(W, j * ch); cx.stroke(); }
  cx.shadowBlur = 0;
  blocks.forEach(b => { cx.fillStyle = `hsla(${b.hue},70%,${14 + b.l * 14}%,.95)`; cx.strokeStyle = `hsla(${b.hue},90%,60%,.7)`; cx.lineWidth = 1; cx.fillRect(b.x, b.y, b.w, b.h); cx.strokeRect(b.x, b.y, b.w, b.h); if ((b.l * 100 + tick / 40 | 0) % 3) { cx.fillStyle = `hsla(${b.hue},100%,75%,.8)`; cx.fillRect(b.x + 3, b.y + 3, 3, 3); cx.fillRect(b.x + b.w - 7, b.y + b.h - 7, 3, 3); } });
  const slow = clamp(S.traffic / 100, .15, 1);
  cars.forEach(c => { c.p += c.v * slow * (sc === 'quake' ? .3 : 1); const L = c.hor ? W : H; if (c.p > L) c.p = 0; if (c.p < 0) c.p = L; const x = c.hor ? c.p : c.lane, y = c.hor ? c.lane : c.p; cx.fillStyle = sc && S.traffic < 70 ? '#ff4d6d' : c.c; cx.shadowColor = cx.fillStyle; cx.shadowBlur = 8; cx.fillRect(x - 2, y - 2, 5, 5); }); cx.shadowBlur = 0;
  if (sc === 'heat') { cx.fillStyle = 'rgba(255,120,30,.14)'; cx.fillRect(0, 0, W, H); }
  if (sc === 'fire' || sc === 'quake' || sc === 'pandemic') { if (tick % 40 === 0) ZONES.forEach((z, i) => zStatus(i) && pulses.push({ x: z.x * W, y: z.y * H, r: 4, c: sc === 'pandemic' ? '139,92,246' : '255,77,109' })); }
  pulses.forEach(p => { p.r += 1.2; cx.strokeStyle = `rgba(${p.c},${Math.max(0, 1 - p.r / 90)})`; cx.lineWidth = 2; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.stroke(); }); pulses = pulses.filter(p => p.r < 90);
  if (sc === 'fire') ZONES.forEach((z, i) => { if (zStatus(i)) { const g = cx.createRadialGradient(z.x * W, z.y * H, 2, z.x * W, z.y * H, 50 + Math.random() * 14); g.addColorStop(0, 'rgba(255,170,40,.9)'); g.addColorStop(1, 'rgba(255,60,0,0)'); cx.fillStyle = g; cx.fillRect(z.x * W - 70, z.y * H - 70, 140, 140); } });
  if (sc === 'rain') { while (rain.length < 160) rain.push({ x: Math.random() * W, y: Math.random() * H, s: 6 + Math.random() * 8 }); cx.strokeStyle = 'rgba(150,200,255,.55)'; cx.lineWidth = 1; rain.forEach(r => { cx.beginPath(); cx.moveTo(r.x, r.y); cx.lineTo(r.x - 2, r.y + 10); cx.stroke(); r.y += r.s; r.x -= .8; if (r.y > H) { r.y = -10; r.x = Math.random() * W; } }); cx.fillStyle = 'rgba(40,90,200,.12)'; cx.fillRect(0, H * .55, W, H * .45); } else rain.length = 0;
  if (sc === 'cyber') { for (let i = 0; i < 6; i++) { cx.fillStyle = `rgba(34,229,139,${Math.random() * .25})`; cx.fillRect(0, Math.random() * H, W, 2 + Math.random() * 6); } cx.fillStyle = '#22e58b'; cx.font = '10px monospace'; for (let i = 0; i < 12; i++) cx.fillText(Math.random() > .5 ? '1' : '0', Math.random() * W, Math.random() * H); }
  ZONES.forEach((z, i) => { const s = zStatus(i), col = SC[s][1], x = z.x * W, y = z.y * H; cx.fillStyle = col; cx.shadowColor = col; cx.shadowBlur = 16; cx.beginPath(); cx.arc(x, y, 7 + Math.sin(tick / 12 + i) * (s ? 2.5 : 1), 0, 7); cx.fill(); cx.shadowBlur = 0; cx.fillStyle = '#e8efff'; cx.font = '600 11px Inter'; cx.fillText(z.a, x + 11, y + 4); });
  if (shake > 0) shake--; if (sc === 'quake' && running) shake = 2;
  cx.restore(); requestAnimationFrame(frame);
}
cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; ZONES.forEach((z, i) => { if (Math.hypot(z.x * W - x, z.y * H - y) < 20) toast(`${z.n} (${z.a}): ${SC[zStatus(i)][0]}`); }); });
addEventListener('resize', layout);

/* ---------- INIT ---------- */
layout(); frame(); renderKpis(); renderZones(); renderHist(); renderC(); loadCity('Kolkata');
setInterval(() => loadCity(coords.name.split(',')[0]), 600000);
