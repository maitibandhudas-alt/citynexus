"use strict";

let currentCity = {
  name: "Kolkata",
  country: "India",
  latitude: 22.5726,
  longitude: 88.3639
};

let currentWeather = null;
let currentAir = null;
let map = null;
let cityMarker = null;
let weatherChartData = [];

const $ = id => document.getElementById(id);

function notify(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.style.display = "block";
  setTimeout(() => toast.style.display = "none", 3000);
}

function scrollToId(id) {
  $(id)?.scrollIntoView({ behavior: "smooth" });
}

function updateClock() {
  $("clock").textContent = new Date().toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

function initialiseMap() {
  map = L.map("map", { zoomControl: true }).setView(
    [currentCity.latitude, currentCity.longitude], 11
  );

  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; CARTO',
    maxZoom: 19
  }).addTo(map);

  cityMarker = L.marker([
    currentCity.latitude,
    currentCity.longitude
  ]).addTo(map).bindPopup("CITYNEXUS: " + currentCity.name);
}

async function searchCity() {
  const query = $("cityInput").value.trim();

  if (!query) {
    notify("Please enter a city name.");
    return;
  }

  notify("Searching for " + query + "...");

  try {
    const url =
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(query) +
      "&count=1&language=en&format=json";

    const response = await fetch(url);
    if (!response.ok) throw new Error("Geocoding service unavailable.");

    const data = await response.json();

    if (!data.results || !data.results.length) {
      notify("City not found. Try another city name.");
      return;
    }

    const place = data.results[0];

    currentCity = {
      name: place.name,
      country: place.country || "",
      latitude: place.latitude,
      longitude: place.longitude
    };

    updateCityHeader();
    map.setView([place.latitude, place.longitude], 11);
    cityMarker.setLatLng([place.latitude, place.longitude])
      .bindPopup("CITYNEXUS: " + place.name)
      .openPopup();

    await loadCityData();
    notify("City updated: " + place.name);

  } catch (error) {
    console.error(error);
    notify("Unable to search city. Check your internet connection.");
  }
}

function updateCityHeader() {
  $("cityTitle").textContent = currentCity.name.toUpperCase();
  $("citySubtitle").textContent =
    currentCity.country + " · Urban intelligence dashboard";

  $("sceneCity").textContent =
    "CITYNEXUS / " + currentCity.name.toUpperCase();

  $("coords").textContent =
    "LAT " + currentCity.latitude.toFixed(3) +
    " / LON " + currentCity.longitude.toFixed(3);
}

async function loadCityData() {
  await Promise.allSettled([
    loadWeather(),
    loadAirQuality()
  ]);

  updateAlerts();
  drawWeatherChart();
  updateInfrastructure();
}

async function loadWeather() {
  const lat = currentCity.latitude;
  const lon = currentCity.longitude;

  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    "&current=temperature_2m,relative_humidity_2m,apparent_temperature," +
    "precipitation,rain,weather_code,wind_speed_10m" +
    "&hourly=temperature_2m,precipitation_probability" +
    "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max" +
    "&forecast_days=3&timezone=auto";

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Weather service unavailable.");

    const data = await response.json();
    currentWeather = data;

    const current = data.current;
    const daily = data.daily;

    $("temperature").textContent =
      Math.round(current.temperature_2m) + "°C";

    $("humidity").textContent =
      current.relative_humidity_2m + "%";

    $("wind").textContent =
      current.wind_speed_10m + " km/h";

    $("rain").textContent =
      (daily.precipitation_probability_max?.[0] ?? 0) + "%";

    $("weatherText").textContent =
      weatherDescription(current.weather_code);

    $("liveCondition").textContent =
      weatherDescription(current.weather_code);

    $("feelsLike").textContent =
      current.apparent_temperature + "°C";

    $("rainfall").textContent =
      current.precipitation + " mm";

    $("uv").textContent =
      daily.uv_index_max?.[0] ?? "Unavailable";

    weatherChartData = data.hourly.temperature_2m.slice(0, 12);

    renderForecast(data);
  } catch (error) {
    console.error(error);
    $("weatherText").textContent = "Weather unavailable";
    $("forecast").textContent = "Could not retrieve weather data.";
  }
}

async function loadAirQuality() {
  const lat = currentCity.latitude;
  const lon = currentCity.longitude;

  const url =
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}` +
    "&current=us_aqi,european_aqi,pm10,pm2_5,nitrogen_dioxide,ozone";

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Air quality service unavailable.");

    const data = await response.json();
    currentAir = data.current;

    const value = currentAir.us_aqi;

    $("aqi").textContent = value ?? "--";
    $("aqiText").textContent = aqiDescription(value);

    $("aqi").className =
      "stat-value " + (value > 100 ? "red" : value > 50 ? "purple" : "green");

  } catch (error) {
    console.error(error);
    $("aqi").textContent = "--";
    $("aqiText").textContent = "Data unavailable";
  }
}

function weatherDescription(code) {
  const descriptions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing fog",
    51: "Light drizzle",
    53: "Drizzle",
    55: "Heavy drizzle",
    61: "Light rain",
    63: "Rain",
    65: "Heavy rain",
    71: "Light snowfall",
    73: "Snowfall",
    75: "Heavy snowfall",
    80: "Rain showers",
    81: "Moderate showers",
    82: "Heavy showers",
    95: "Thunderstorm",
    96: "Thunderstorm with hail",
    99: "Severe thunderstorm"
  };

  return descriptions[code] || "Weather data available";
}

function aqiDescription(value) {
  if (value == null) return "Unavailable";
  if (value <= 50) return "Good";
  if (value <= 100) return "Moderate";
  if (value <= 150) return "Unhealthy for sensitive groups";
  if (value <= 200) return "Unhealthy";
  if (value <= 300) return "Very unhealthy";
  return "Hazardous";
}

function renderForecast(data) {
  const times = data.hourly.time;
  const temps = data.hourly.temperature_2m;
  const rain = data.hourly.precipitation_probability;

  let html = "";

  for (let i = 0; i < Math.min(6, times.length); i++) {
    const time = new Date(times[i]).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

    html += `
      <div class="infra-row">
        <div class="infra-top">
          <span>${time}</span>
          <b class="cyan">${Math.round(temps[i])}°C</b>
        </div>
        <div class="small">Rain probability: ${rain[i] ?? 0}%</div>
      </div>
    `;
  }

  $("forecast").innerHTML = html;
}

function updateAlerts() {
  const alerts = [];

  if (currentWeather) {
    const temp = currentWeather.current.temperature_2m;
    const rain = currentWeather.daily.precipitation_probability_max?.[0] ?? 0;
    const wind = currentWeather.current.wind_speed_10m;
    const code = currentWeather.current.weather_code;

    if (temp >= 35) {
      alerts.push({
        type: "warning",
        title: "High temperature",
        message: "Current temperature is elevated. Monitor heat conditions."
      });
    }

    if (rain >= 70 || [65, 82, 95, 96, 99].includes(code)) {
      alerts.push({
        type: "warning",
        title: "Rainfall watch",
        message: "Weather data indicates a possibility of significant rain."
      });
    }

    if (wind >= 40) {
      alerts.push({
        type: "warning",
        title: "Strong wind watch",
        message: "Wind speed is elevated. Monitor local weather updates."
      });
    }
  }

  if (currentAir && currentAir.us_aqi > 100) {
    alerts.push({
      type: "danger",
      title: "Air quality alert",
      message: "Air quality index is elevated. Sensitive people should follow local health guidance."
    });
  }

  if (!alerts.length) {
    alerts.push({
      type: "",
      title: "Conditions monitored",
      message: "No threshold-based weather or air-quality alert detected in the available data."
    });
  }

  $("alerts").innerHTML = alerts.map(item => `
    <div class="alert ${item.type}">
      <strong>${item.title}</strong>
      ${item.message}
    </div>
  `).join("");
}

function drawWeatherChart() {
  const canvas = $("weatherChart");
  const ctx = canvas.getContext("2d");

  const width = canvas.clientWidth || 300;
  const height = 175;
  const ratio = window.devicePixelRatio || 1;

  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.scale(ratio, ratio);

  ctx.clearRect(0, 0, width, height);

  const values = weatherChartData.length
    ? weatherChartData
    : [20, 22, 23, 25, 24, 26, 25, 23];

  const min = Math.min(...values) - 3;
  const max = Math.max(...values) + 3;
  const left = 30;
  const right = width - 12;
  const top = 18;
  const bottom = height - 25;

  ctx.strokeStyle = "#203d5b";
  ctx.lineWidth = 1;

  for (let i = 0; i < 4; i++) {
    const y = top + (bottom - top) * i / 3;
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.stroke();
  }

  const points = values.map((value, index) => ({
    x: left + (right - left) * index / Math.max(values.length - 1, 1),
    y: bottom - ((value - min) / (max - min || 1)) * (bottom - top)
  }));

  const gradient = ctx.createLinearGradient(0, top, 0, bottom);
  gradient.addColorStop(0, "rgba(0,229,255,.28)");
  gradient.addColorStop(1, "rgba(0,229,255,0)");

  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });

  ctx.lineTo(points[points.length - 1].x, bottom);
  ctx.lineTo(points[0].x, bottom);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });

  ctx.strokeStyle = "#00e5ff";
  ctx.lineWidth = 2;
  ctx.stroke();

  points.forEach(point => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#00e5ff";
    ctx.fill();
  });

  ctx.fillStyle = "#8197b5";
  ctx.font = "9px Inter";
  ctx.fillText("Temperature (°C)", left, 10);
}

function updateInfrastructure() {
  const items = [
    ["Water supply", 87],
    ["Electricity", 93],
    ["Traffic flow", 72],
    ["Healthcare access", 89],
    ["Emergency readiness", 82]
  ];

  $("infrastructure").innerHTML = items.map(([name, value]) => `
    <div class="infra-row">
      <div class="infra-top">
        <span>${name}</span>
        <b class="cyan">${value}%</b>
      </div>
      <div class="meter"><span style="width:${value}%"></span></div>
    </div>
  `).join("");

  $("greenScore").textContent = "78 / 100";
}

function runSimulation(type) {
  const scenarios = {
    "Heavy Rain": {
      risk: "Flooding and waterlogging risk",
      action: "Illustrative response: inspect drainage, monitor low-lying areas, and prepare public alerts."
    },
    "Heatwave": {
      risk: "High heat exposure risk",
      action: "Illustrative response: open cooling centres, provide drinking water, and issue heat-safety guidance."
    },
    "Earthquake": {
      risk: "Structural and emergency response risk",
      action: "Illustrative response: follow official safety guidance, inspect buildings, and coordinate emergency services."
    },
    "Cyclone": {
      risk: "High wind and coastal flooding risk",
      action: "Illustrative response: monitor official warnings, prepare shelters, and plan safe evacuation routes."
    }
  };

  const result = scenarios[type];

  $("simulationResult").innerHTML = `
    <strong class="purple">${type} scenario</strong><br>
    ${result.risk}<br>
    ${result.action}
    <br><br><span class="small">Educational simulation only. Not a real forecast or emergency warning.</span>
  `;
}

function askAssistant() {
  const input = $("chatInput");
  const question = input.value.trim();

  if (!question) return;

  addChat("You", question);
  const q = question.toLowerCase();

  let answer = "";

  if (q.includes("weather") || q.includes("temperature") || q.includes("rain")) {
    answer = currentWeather
      ? `${currentCity.name}: ${currentWeather.current.temperature_2m}°C, ${weatherDescription(currentWeather.current.weather_code)}, humidity ${currentWeather.current.relative_humidity_2m}%, wind ${currentWeather.current.wind_speed_10m} km/h.`
      : "Weather information is currently unavailable.";
  } else if (q.includes("air") || q.includes("aqi") || q.includes("pollution")) {
    answer = currentAir
      ? `The current US AQI reading for ${currentCity.name} is ${currentAir.us_aqi}. Category: ${aqiDescription(currentAir.us_aqi)}.`
      : "Air-quality information is currently unavailable.";
  } else if (q.includes("infrastructure") || q.includes("water") || q.includes("traffic") || q.includes("power") || q.includes("health")) {
    answer = "The infrastructure panel displays illustrative indicators for water, electricity, traffic, healthcare and emergency readiness. These are demonstration values, not verified live municipal readings.";
  } else if (q.includes("simulation") || q.includes("cyclone") || q.includes("earthquake") || q.includes("heatwave")) {
    answer = "Use the Disaster Simulator panel to explore educational preparedness scenarios. Its outputs are not real emergency predictions.";
  } else if (q.includes("city") || q.includes("location")) {
    answer = `The selected city is ${currentCity.name}, ${currentCity.country}. Coordinates: ${currentCity.latitude}, ${currentCity.longitude}.`;
  } else if (q.includes("help")) {
    answer = "I can explain the selected city's weather, air quality, location, infrastructure demonstration indicators and disaster simulations.";
  } else {
    answer = "I can answer questions about the selected city's available weather, air quality, map and demonstration infrastructure data. Try asking about one of these topics.";
  }

  addChat("CITYNEXUS AI", answer);
  input.value = "";
}

function addChat(sender, message) {
  const log = $("chatLog");
  const line = document.createElement("p");
  const strong = document.createElement("strong");
  strong.textContent = sender + ": ";
  line.appendChild(strong);
  line.appendChild(document.createTextNode(message));
  log.appendChild(line);
  log.scrollTop = log.scrollHeight;
}

function downloadReport() {
  const report = {
    project: "CITYNEXUS",
    generatedAt: new Date().toISOString(),
    city: currentCity,
    weather: currentWeather?.current ?? "Unavailable",
    airQuality: currentAir ?? "Unavailable",
    note: "Infrastructure values and disaster scenarios are illustrative demonstrations, not live municipal sensor data."
  };

  const blob = new Blob(
    [JSON.stringify(report, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "CITYNEXUS_" +
    currentCity.name.replace(/[^a-z0-9]/gi, "_") +
    "_report.json";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
  notify("City report downloaded.");
}

window.addEventListener("resize", drawWeatherChart);

async function startDashboard() {
  updateCityHeader();
  initialiseMap();
  updateInfrastructure();
  await loadCityData();
}

startDashboard();
