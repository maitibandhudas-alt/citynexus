// CITYNEXUS script.js - Matching your original picture

// 1. Live Clock - Top right
setInterval(() => {
  document.getElementById('clock').textContent =
    new Date().toLocaleString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).replace(',', ' |');
}, 1000);

// 2. Sidebar Menu
document.querySelectorAll('#nav a').forEach(a => {
  a.onclick = () => {
    document.querySelectorAll('#nav a').forEach(x => x.classList.remove('active'));
    a.classList.add('active');
  };
});

// 3. Infrastructure Status - 5 lines
let infraData = [
  ['Water Supply', 98, '#22d3ee'],
  ['Power Grid', 97, '#facc15'],
  ['Road Network', 94, '#4ade80'],
  ['Healthcare', 96, '#c084fc'],
  ['Public Transport', 93, '#38bdf8']
];

function drawInfra() {
  document.getElementById('infra').innerHTML = infraData.map(x =>
    `<div class="flex items-center gap-2">
       <span class="w-[104px]">${x[0]}</span>
       <span class="bar"><div style="width:${x[1]}%;background:${x[2]}"></div></span>
       <b class="w-8 text-right">${x[1]}%</b>
     </div>`
  ).join('');
}
drawInfra();

// 4. City Analytics Chart - Water + Power only
new Chart(document.getElementById('chart'), {
  type: 'line',
  data: {
    labels: ['00h','03h','06h','09h','12h','15h','18h','21h','24h'],
    datasets: [
      {
        label: 'Water',
        data: [STRIPPED binary array with 9 items],
        borderColor: '#22d3ee',
        backgroundColor: '#22d3ee26',
        fill: true,
        tension: .45,
        pointRadius: 2,
        pointBackgroundColor: '#22d3ee'
      },
      {
        label: 'Power',
        data: [STRIPPED binary array with 9 items],
        borderColor: '#facc15',
        backgroundColor: '#a855f726',
        fill: true,
        tension: .45,
        pointRadius: 2,
        pointBackgroundColor: '#facc15'
      }
    ]
  },
  options: {
    plugins: { legend: { display: false } },
    scales: {
      x: {
        ticks: { color: '#93c5fd', font: { size: 9 } },
        grid: { color: '#1e3a8a33' }
      },
      y: {
        min: 0, max: 100,
        ticks: { color: '#93c5fd', font: { size: 9 } },
        grid: { color: '#1e3a8a33' }
      }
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
    rain:   [82, 91, 68, 'Flood Risk Detected<br>in Zone 4', 'Heavy Rainfall'],
    heat:   [76, 84, 88, 'Heatwave Alert<br>in Zone 2', 'High Temperature 42°C'],
    quake:  [65, 58, 45, 'Earthquake Impact<br>in Zone 1', 'Seismic Activity 5.6'],
    attack: [94, 62, 90, 'Cycle Attack on<br>Power Grid', 'Grid Intrusion Detected']
  }[scenario];

  infraData[0][1] = e[0];
  infraData[1][1] = e[1];
  infraData[2][1] = e[2];
  drawInfra();

  document.querySelectorAll('[data-kpi]').forEach((k, i) => {
    k.textContent = e[i] + '%';
  });

  document.getElementById('alertTitle').innerHTML = e[3];
  document.getElementById('cause').textContent = e[4];
  document.getElementById('simResult').textContent = '⚠️ Simulation complete';
};

// 6. Live City Data - Kolkata / Haldia / Tamluk / Other Zones
async function loadWeather(lat, lon) {
  let w = document.getElementById('weather');
  try {
    let url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,precipitation_probability&forecast_days=2&timezone=Asia%2FKolkata`;
    let d = await (await fetch(url)).json();
    let h = new Date().getHours();

    w.innerHTML = d.hourly.time.slice(h, h + 8).map((t, i) =>
      `<tr class="border-b border-blue-950/70">
         <td class="py-[3px]">${t.slice(11, 16)}</td>
         <td>${d.hourly.temperature_2m[h + i]} °C</td>
         <td>${d.hourly.precipitation_probability[h + i] || 0}%</td>
       </tr>`
    ).join('');
  } catch (err) {
    console.log('Weather error', err);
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
}, 300000); // 5 minutes refresh

// 7. AI Assistant
function ask(t) {
  document.getElementById('aiText').textContent = {
    traffic: '🚗 Traffic 94% Smooth, congestion near Zone 4',
    water: '💧 Water 98% healthy, no leakage',
    report: '⛔ Click Report a Problem in Quick Actions',
    tips: '🌱 AQI 42 Good, use public transport today'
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
  let report = `CITYNEXUS Report
${new Date().toLocaleString('en-IN')}
Water 98% | Power 97% | Traffic 94% | AQI 42
Alert: Flood Risk Zone 4
CO2 Reduced: 12.5 tons | Trees Planted: 4,121`;

  let a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([report], { type: 'text/plain' }));
  a.download = 'CITYNEXUS-Report.txt';
  a.click();
  URL.revokeObjectURL(a.href);
}

console.log('CITYNEXUS script.js loaded');
