// CITYNEXUS script.js

// 1. Live Clock
setInterval(() => {
  document.getElementById('clock').textContent =
    new Date().toLocaleString('en-IN', {
      weekday: 'short', day: 'numeric', month: 'short',
      year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
}, 1000);

// 2. Sidebar Menu Click
document.querySelectorAll('#nav a').forEach(a => {
  a.onclick = () => {
    document.querySelectorAll('#nav a').forEach(x => x.classList.remove('active'));
    a.classList.add('active');
  };
});

// 3. Infrastructure Status Bars
let infraData = [
  ['Water Supply', 98, '#22d3ee'],
  ['Power Grid', 97, '#facc15'],
  ['Road Network', 94, '#4ade80'],
  ['Healthcare', 96, '#c084fc']
];

function drawInfra() {
  document.getElementById('infra').innerHTML = infraData.map(x =>
    `<p>${x[0]} <span class="float-right">${x[1]}%</span></p>
     <div class="bar"><div style="width:${x[1]}%;background:${x[2]}"></div></div>`
  ).join('');
}
drawInfra();

// 4. City Analytics Chart
new Chart(document.getElementById('chart'), {
  type: 'line',
  data: {
    labels: ['00h', '04h', '08h', '12h', '16h', '20h', '24h'],
    datasets: [
      { label: 'Water', data: [90, 92, 95, 97, 98, 98, 98], borderColor: '#22d3ee', tension: .4 },
      { label: 'Power', data: [88, 90, 93, 95, 96, 97, 97], borderColor: '#facc15', tension: .4 },
      { label: 'Traffic', data: [70, 75, 85, 90, 92, 94, 94], borderColor: '#4ade80', tension: .4 },
      { label: 'Air', data: [80, 82, 85, 88, 90, 92, 95], borderColor: '#c084fc', tension: .4 }
    ]
  },
  options: {
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: '#93c5fd' } },
      y: { ticks: { color: '#93c5fd' } }
    }
  }
});

// 5. Run Simulation
let scenario = 'rain';

document.querySelectorAll('.sim').forEach(s => {
  s.onclick = () => {
    document.querySelectorAll('.sim').forEach(x => x.classList.remove('active'));
    s.classList.add('active');
    scenario = s.dataset.s;
  };
});

document.getElementById('runSim').onclick = () => {
  let e = {
    rain:   [82, 91, 68, 'Flood Risk Detected in Zone 4', 'Heavy Rainfall'],
    heat:   [76, 84, 88, 'Heatwave Alert in Zone 2', 'High Temperature 42°C'],
    quake:  [65, 58, 45, 'Earthquake Impact Zone 1', 'Seismic Activity 5.6'],
    attack: [94, 62, 90, 'Cyber Attack on Power Grid', 'Grid Intrusion Detected']
  }[scenario];

  infraData[0][1] = e[0];
  infraData[1][1] = e[1];
  infraData[2][1] = e[2];
  drawInfra();

  document.querySelectorAll('[data-kpi]').forEach((k, i) => {
    k.textContent = e[i] + '%';
  });

  document.getElementById('alertTitle').textContent = e[3];
  document.getElementById('cause').textContent = e[4];
  document.getElementById('simResult').textContent =
    '⚠️ Simulation complete: ' + e[3];
};

// 6. Live City Data - Kolkata / Haldia / Tamluk
async function loadWeather(lat, lon) {
  let w = document.getElementById('weather');
  w.innerHTML = '<tr><td>Loading...</td></tr>';

  try {
    let url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,precipitation_probability&forecast_days=2&timezone=Asia%2FKolkata`;
    let d = await (await fetch(url)).json();
    let h = new Date().getHours();

    w.innerHTML = d.hourly.time.slice(h, h + 6).map((t, i) =>
      `<tr class="border-t border-blue-950">
         <td class="py-1.5">${t.slice(11, 16)}</td>
         <td>${d.hourly.temperature_2m[h + i]} °C</td>
         <td>${d.hourly.precipitation_probability[h + i] || 0}%</td>
       </tr>`
    ).join('');

  } catch (err) {
    w.innerHTML = '<tr><td>Live data unavailable</td></tr>';
  }
}

document.querySelectorAll('.city').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('.city').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    loadWeather(b.dataset.lat, b.dataset.lon);
  };
});

loadWeather(22.57, 88.36); // Kolkata first
setInterval(() => {
  let active = document.querySelector('.city.active');
  if (active) loadWeather(active.dataset.lat, active.dataset.lon);
}, 300000); // refresh every 5 minutes

// 7. AI Assistant
function ask(t) {
  document.getElementById('aiText').textContent = {
    traffic: '🚗 Traffic Flow 94% - Smooth, congestion near Zone 4',
    water: '💧 Water Network 98% healthy, no leakage',
    report: '⛔ Click Report a Problem in Quick Actions',
    tips: '🌱 AQI Good 42, use public transport today'
  }[t];
}

// 8. Quick Actions
function reportProblem() {
  let p = prompt('Describe problem & zone:');
  if (p) {
    alert('✅ Complaint Registered\nTicket: CNX' +
      Math.floor(Math.random() * 90000 + 10000) + '\n' + p);
  }
}

function downloadReport() {
  let report =
`CITYNEXUS Report
${new Date().toLocaleString('en-IN')}
Water 98% | Power 97% | Traffic 94% | AQI 42
Alert: Flood Risk Zone 4
CO2 Reduced: 12.5 tons | Trees: 4,121`;

  let a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([report], { type: 'text/plain' }));
  a.download = 'CITYNEXUS-Report.txt';
  a.click();
  URL.revokeObjectURL(a.href);
}

console.log('CITYNEXUS script.js loaded');
