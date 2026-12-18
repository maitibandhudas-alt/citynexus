// ================= CITYNEXUS script.js =================
// Exact picture working principles

const panel = document.getElementById('panel');
const pTitle = document.getElementById('pTitle');
const pBody = document.getElementById('pBody');
const pExtra = document.getElementById('pExtra');
const clock = document.getElementById('clock');
const weatherBox = document.getElementById('weatherBox');
const aiBox = document.getElementById('aiBox');
const simBox = document.getElementById('simBox');

// ---------- 1. POPUP PANEL ----------
function show(title, body) {
  pTitle.innerHTML = title;
  pBody.innerHTML = body;
  pExtra.innerHTML = '';
  panel.style.display = 'grid';
}
function closePanel() {
  panel.style.display = 'none';
}
panel.addEventListener('click', function(e) {
  if (e.target === panel) closePanel();
});

// ---------- 2. LIVE CLOCK ----------
function updateClock() {
  clock.textContent = new Date().toLocaleString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}
updateClock();
setInterval(updateClock, 1000);

// ---------- 3. LIVE WEATHER API ----------
// Kolkata / Haldia / Tamluk - Open-Meteo
let currentCity = { lat: 22.57, lon: 88.36, name: 'Kolkata' };

async function loadWeather(lat, lon, name) {
  currentCity = { lat, lon, name };
  weatherBox.innerHTML = 'Loading ' + name + '...';

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,precipitation_probability&forecast_days=2&timezone=Asia%2FKolkata`;
    const res = await fetch(url);
    const data = await res.json();

    const h = new Date().getHours();
    let html = '';

    for (let i = 0; i < 6; i++) {
      const time = data.hourly.time[h + i].slice(11, 16);
      const temp = data.hourly.temperature_2m[h + i];
      const rain = data.hourly.precipitation_probability[h + i] || 0;
      html += `${time} &nbsp;&nbsp; ${temp} °C &nbsp;&nbsp; ${rain}%<br>`;
    }
    weatherBox.innerHTML = html;

  } catch (err) {
    weatherBox.innerHTML = 'Live data not available<br>Check internet connection';
  }
}

// Load Kolkata first, auto refresh every 5 minutes
loadWeather(22.57, 88.36, 'Kolkata');
setInterval(() => loadWeather(currentCity.lat, currentCity.lon, currentCity.name), 300000);

// ---------- 4. SIMULATION ----------
let simName = 'Heavy Rain';
let simEffect = 'Flood in Zone 4, Traffic drops to 68%, Water pressure high';

const simulations = {
  'Heavy Rain': 'Flood in Zone 4<br>Traffic drops to 68%<br>Water Level: +2.4m<br>Drainage: Overloaded',
  'Heatwave': 'Temperature: 42°C<br>Power Load: 96%<br>Water Demand: +30%<br>Health Alert: Zone 2',
  'Earthquake': 'Magnitude: 5.6<br>Power drops to 58%<br>Roads blocked in Zone 1<br>Emergency teams deployed',
  'Cycle Attack': 'Cyber attack on Power Grid<br>Power drops to 62%<br>AI Firewall: Active<br>Attack blocked in 4 mins'
};

function selectSim(name, effect) {
  simName = name;
  simEffect = simulations[name] || effect;
  simBox.textContent = 'Selected: ' + name;
}

function runSim() {
  simBox.textContent = '▶ Running ' + simName + '...';

  setTimeout(() => {
    simBox.innerHTML = '⚠️ Simulation Complete: ' + simName;
    show(
      '🧊 Simulation: ' + simName,
      simEffect + '<br><br><b>AI Recommendation:</b><br>Activate emergency team in affected zone.<br>Alert nearby hospitals and authorities.'
    );
  }, 1200);
}

// ---------- 5. AI ASSISTANT ----------
function ask(type) {
  const answers = {
    traffic: '🚗 Traffic 94% Smooth, congestion only near Zone 4',
    water: '💧 Water 98% Healthy, no leakage detected',
    report: '⛔ Click Report a Problem and enter your zone',
    tips: '🌱 AQI Good 42, use public transport today'
  };
  aiBox.textContent = answers[type] || 'Hello! How can I help you today?';

  // Also show detailed popup
  const details = {
    traffic: 'Traffic Flow: <b>94%</b><br>Zone 1: Smooth<br>Zone 2: Smooth<br>Zone 3: Moderate<br>Zone 4: Slow due to flood risk',
    water: 'Water Network: <b>98%</b><br>Pressure: Normal<br>Leakage: None<br>Supply: All zones active',
    report: 'Use <b>Report a Problem</b> button in Quick Actions.<br>Your complaint will get a Ticket ID instantly.',
    tips: '🍃 AQI: 42 Good<br>🌳 CO₂ Reduced: 12.5 tons<br>🌱 Trees Planted: 4,121<br>Tip: Save water, use public transport.'
  };
  // Uncomment next line if you want popup also
  // show('🤖 AI Assistant', details[type]);
}

// ---------- 6. SEARCH ----------
function searchCity() {
  show('🔍 Search Zones, Infrastructure', '<input id="q" placeholder="Type zone, water, traffic, power, flood...">');

  setTimeout(() => {
    const q = document.getElementById('q');
    q.focus();
    q.addEventListener('change', () => {
      const value = q.value.toLowerCase();
      let result = 'Status: Normal<br>Health: 94-98%<br>No major issue found.';

      if (value.includes('flood') || value.includes('zone 4'))
        result = '⚠️ Flood Risk High in Zone 4<br>Cause: Heavy Rainfall<br>Est. Impact: ~12:00 PM';
      else if (value.includes('water'))
        result = '💧 Water Network Health: 98%<br>Pressure: Normal';
      else if (value.includes('power') || value.includes('electric'))
        result = '⚡ Power Supply: 97%<br>Grid: Stable';
      else if (value.includes('traffic'))
        result = '🚗 Traffic Flow: 94%<br>Roads: Smooth';
      else if (value.includes('air') || value.includes('aqi'))
        result = '🍃 Air Quality: Good<br>AQI: 42';

      show('Result for: ' + q.value, result);
    });
  }, 100);
}

// ---------- 7. REPORT A PROBLEM ----------
function reportProblem() {
  show('⛔ Report a Problem', '<input id="r" placeholder="Zone + Problem, e.g. Zone 4 waterlogging">');

  setTimeout(() => {
    const r = document.getElementById('r');
    r.focus();

    const btn = document.createElement('button');
    btn.textContent = 'Submit Complaint';
    btn.onclick = () => {
      if (!r.value.trim()) {
        alert('Please write your problem first');
        return;
      }
      const ticket = 'CNX' + Math.floor(Math.random() * 90000 + 10000);
      show(
        '✅ Complaint Registered',
        'Ticket ID: <b>' + ticket + '</b><br>' +
        'Problem: ' + r.value + '<br>' +
        'Status: Assigned to Zone Team<br>' +
        'Team will reach in 30 mins.'
      );
    };
    pExtra.appendChild(btn);
  }, 100);
}

// ---------- 8. DOWNLOAD CITY REPORT ----------
function downloadReport() {
  const report =
`CITYNEXUS - Smart City Report
Date: ${new Date().toLocaleString('en-IN')}

Water Network Health : 98%
Power Supply         : 97%
Traffic Flow         : 94%
Air Quality          : Good (AQI 42)
Emergency Ready      : 96%

AI ALERT:
Flood Risk Detected in Zone 4
Risk Level: High
Cause: Heavy Rainfall

GREEN IMPACT:
CO2 Reduced: 12.5 tons
Trees Planted: 4,121

City: ${currentCity.name}
CITYNEXUS v2.0 | Smarter City, Better Life`;

  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([report], { type: 'text/plain' }));
  a.download = 'CITYNEXUS-Report.txt';
  a.click();
  URL.revokeObjectURL(a.href);
}

// ---------- 9. EXTRA WORKING FUNCTIONS ----------
function showZone(zone) {
  const zones = {
    1: 'Zone 1: Normal<br>Water: 98% | Power: 97% | Traffic: 95%',
    2: 'Zone 2: Normal<br>Water: 97% | Power: 96% | Traffic: 94%',
    3: 'Zone 3: Normal<br>Water: 98% | Power: 97% | Traffic: 93%',
    4: 'Zone 4: ⚠️ Flood Risk High<br>Water Level Rising<br>Traffic: Slow'
  };
  show('📍 Zone ' + zone, zones[zone]);
}

function contactAuthorities() {
  show('📞 Contact Authorities',
    'Emergency: <b>112</b><br>Fire: <b>101</b><br>Ambulance: <b>102</b><br>Police: <b>100</b><br>Municipal Helpline: 1800-XXX-XXXX'
  );
}

console.log('CITYNEXUS script.js loaded successfully');
