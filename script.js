/* =========================================
   CITYNEXUS v3.0
   Smart City Intelligence Platform
   ========================================= */

let currentCity = "Kolkata";
let currentCountry = "India";
let currentWeather = null;
let currentAir = null;
let currentForecast = null;
let selectedSimulation = "";
let cityCoordinates = {lat:22.5726, lon:88.3639};

const $ = id => document.getElementById(id);


// CLOCK

function updateClock(){
  $("clock").textContent = new Date().toLocaleString();
}
updateClock();
setInterval(updateClock,1000);


// MAP

const map = L.map("map", {
  zoomControl:true
}).setView([22.5726,88.3639],12);

const streetLayer = L.tileLayer(
  "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  {
    attribution:"© OpenStreetMap © CARTO",
    maxZoom:19
  }
).addTo(map);

const satelliteLayer = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  {
    attribution:"Tiles © Esri",
    maxZoom:19
  }
);

let cityMarker = L.marker([22.5726,88.3639]).addTo(map);
let zoneMarkers = [];

cityMarker.bindPopup("<b>Kolkata, India</b>");

function addCityZones(lat,lon){

  zoneMarkers.forEach(marker => map.removeLayer(marker));
  zoneMarkers = [];

  const zones = [
    {name:"Water Network",icon:"💧",color:"#00cfff",lat:.012,lon:.015},
    {name:"Power Station",icon:"⚡",color:"#ffd34d",lat:-.014,lon:.022},
    {name:"Traffic Junction",icon:"🚘",color:"#00e5a0",lat:.018,lon:-.019},
    {name:"Healthcare Zone",icon:"🏥",color:"#b36bff",lat:-.021,lon:-.012},
    {name:"Public Transport",icon:"🚆",color:"#ff5079",lat:.004,lon:-.027}
  ];

  zones.forEach(zone => {

    const marker = L.circleMarker(
      [lat + zone.lat, lon + zone.lon],
      {
        radius:9,
        color:zone.color,
        fillColor:zone.color,
        fillOpacity:.9,
        weight:2
      }
    ).addTo(map);

    marker.bindPopup(`
      <b>${zone.icon} ${zone.name}</b><br>
      Illustrative city zone.<br>
      Actual infrastructure sensors are not connected.
    `);

    zoneMarkers.push(marker);
  });
}

function setMapMode(mode,button){

  if(mode === "satellite"){
    map.removeLayer(streetLayer);
    satelliteLayer.addTo(map);
  }else{
    map.removeLayer(satelliteLayer);
    streetLayer.addTo(map);
  }

  document.querySelectorAll(".map-controls button")
    .forEach(b=>b.classList.remove("active"));

  button.classList.add("active");
}


// CITY SEARCH

async function searchCity(){

  const input = $("citySearch");
  const city = input.value.trim();

  if(!city){
    alert("Enter a city name first.");
    return;
  }

  const button = document.querySelector(".search button");
  button.disabled = true;
  button.textContent = "Searching...";

  try{

    const response = await fetch(
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(city) +
      "&count=5&language=en&format=json"
    );

    if(!response.ok) throw new Error("Location service unavailable.");

    const data = await response.json();

    if(!data.results || data.results.length === 0){
      throw new Error("City not found. Try another name.");
    }

    // Prefer a city or populated settlement result.
    const location = data.results.find(
      item => ["city","town","village","municipality"].includes(item.feature_code?.toLowerCase())
    ) || data.results[0];

    currentCity = location.name;
    currentCountry = location.country || "";
    cityCoordinates = {
      lat:location.latitude,
      lon:location.longitude
    };

    $("cityName").textContent = currentCity + ", " + currentCountry;
    $("alertCity").textContent = currentCity;

    cityMarker.setLatLng([
      location.latitude,
      location.longitude
    ]);

    cityMarker.bindPopup(
      `<b>${currentCity}, ${currentCountry}</b>`
    );

    map.flyTo(
      [location.latitude,location.longitude],
      12,
      {duration:1.5}
    );

    addCityZones(location.latitude,location.longitude);

    $("mapInfo").innerHTML =
      `<strong>${currentCity}, ${currentCountry}</strong><br>
       Loading live information...`;

    $("message").textContent = "Loading city data...";

    await loadWeather(location.latitude,location.longitude);

    $("message").textContent =
      "City updated successfully: " + currentCity;

    input.value = "";

    $("mapCard").scrollIntoView({
      behavior:"smooth",
      block:"center"
    });

  }catch(error){

    $("message").textContent = error.message;
    alert(error.message);

  }finally{

    button.disabled = false;
    button.textContent = "Search";

  }
}


// WEATHER DESCRIPTION

function weatherDescription(code){

  const descriptions = {
    0:"Clear Sky ☀️",
    1:"Mainly Clear 🌤️",
    2:"Partly Cloudy ⛅",
    3:"Overcast ☁️",
    45:"Foggy 🌫️",
    48:"Foggy 🌫️",
    51:"Light Drizzle 🌧️",
    53:"Moderate Drizzle 🌧️",
    55:"Heavy Drizzle 🌧️",
    61:"Slight Rain 🌦️",
    63:"Moderate Rain 🌧️",
    65:"Heavy Rain 🌧️",
    71:"Light Snow ❄️",
    73:"Moderate Snow ❄️",
    75:"Heavy Snow ❄️",
    80:"Rain Showers 🌧️",
    81:"Moderate Showers 🌧️",
    82:"Heavy Showers ⛈️",
    95:"Thunderstorm ⛈️",
    96:"Thunderstorm with Hail ⛈️",
    99:"Severe Thunderstorm ⛈️"
  };

  return descriptions[code] || "Weather unavailable";
}


// WEATHER API

async function loadWeather(lat,lon){

  const url =
    "https://api.open-meteo.com/v1/forecast?" +
    "latitude=" + lat +
    "&longitude=" + lon +
    "&current=temperature_2m,relative_humidity_2m," +
    "apparent_temperature,is_day,precipitation," +
    "weather_code,wind_speed_10m" +
    "&hourly=temperature_2m,precipitation_probability" +
    "&timezone=auto&forecast_days=2";

  const response = await fetch(url);

  if(!response.ok){
    throw new Error("Weather information unavailable.");
  }

  const data = await response.json();

  currentWeather = data.current;
  currentForecast = data.hourly;

  displayWeather(data);

  await loadAirQuality(lat,lon);

}


// DISPLAY WEATHER

function displayWeather(data){

  const w = data.current;
  const description = weatherDescription(w.weather_code);

  $("temp").textContent = w.temperature_2m + "°C";
  $("humidity").textContent = w.relative_humidity_2m + "%";
  $("wind").textContent = w.wind_speed_10m + " km/h";

  $("alertWeather").textContent = description;

  $("mapInfo").innerHTML = `
    <strong>${currentCity}, ${currentCountry}</strong><br>
    🌡 ${w.temperature_2m}°C<br>
    💧 Humidity: ${w.relative_humidity_2m}%<br>
    💨 Wind: ${w.wind_speed_10m} km/h<br>
    🌧 Rain: ${w.precipitation} mm
  `;

  const riskyWeather =
    [65,82,95,96,99].includes(w.weather_code) ||
    w.precipitation >= 10;

  $("alertStatus").textContent =
    riskyWeather ? "Weather Alert" : "Systems Normal";

  $("alertStatus").style.color =
    riskyWeather ? "#ff5778" : "#00e5a0";

  $("alertText").textContent =
    description +
    " Temperature: " + w.temperature_2m +
    "°C. Humidity: " + w.relative_humidity_2m +
    "%. Wind: " + w.wind_speed_10m + " km/h.";

  displayForecast(data.hourly,w.time);
  drawAnalytics(data);
}


// HOURLY FORECAST

function displayForecast(hourly,currentTime){

  let start = hourly.time.findIndex(
    time => time >= currentTime
  );

  if(start < 0) start = 0;

  let html = "";

  for(let i=start;i<Math.min(start+8,hourly.time.length);i++){

    html += `
      <tr>
        <td>${hourly.time[i].substring(11,16)}</td>
        <td>${hourly.temperature_2m[i]}°C</td>
        <td>${hourly.precipitation_probability[i] ?? "--"}%</td>
      </tr>
    `;
  }

  $("weatherData").innerHTML = html;
}


// AIR QUALITY API

async function loadAirQuality(lat,lon){

  try{

    const url =
      "https://air-quality-api.open-meteo.com/v1/air-quality?" +
      "latitude=" + lat +
      "&longitude=" + lon +
      "&current=us_aqi,european_aqi,pm2_5,pm10,nitrogen_dioxide" +
      "&timezone=auto";

    const response = await fetch(url);

    if(!response.ok) throw new Error("AQI unavailable");

    const data = await response.json();

    currentAir = data.current;

    const aqi = currentAir.us_aqi;

    $("airValue").textContent =
      aqi == null ? "N/A" : aqi;

    $("airSub").textContent =
      "US AQI · " + airLabel(aqi);

  }catch(error){

    currentAir = null;
    $("airValue").textContent = "N/A";
    $("airSub").textContent = "Data unavailable";

  }
}

function airLabel(aqi){

  if(aqi == null) return "Unavailable";
  if(aqi <= 50) return "Good";
  if(aqi <= 100) return "Moderate";
  if(aqi <= 150) return "Sensitive groups";
  if(aqi <= 200) return "Unhealthy";
  if(aqi <= 300) return "Very Unhealthy";

  return "Hazardous";
}


// QUICK CITY BUTTONS

function quickCity(city){
  $("citySearch").value = city;
  searchCity();
}

function focusSearch(){
  $("citySearch").focus();
}


// ALERT DETAILS

function checkConditions(){

  if(!currentWeather){
    alert("Weather data is not available.");
    return;
  }

  const w = currentWeather;
  const a = currentAir;

  alert(
    "CITYNEXUS CITY REPORT\n\n" +
    "City: " + currentCity + "\n" +
    "Country: " + currentCountry + "\n\n" +
    "Temperature: " + w.temperature_2m + "°C\n" +
    "Humidity: " + w.relative_humidity_2m + "%\n" +
    "Wind: " + w.wind_speed_10m + " km/h\n" +
    "Weather: " + weatherDescription(w.weather_code) + "\n" +
    "Rainfall: " + w.precipitation + " mm\n" +
    "US AQI: " + (a ? a.us_aqi : "Unavailable") +
    "\n\nInfrastructure indicators are demonstration values."
  );
}


// SIMULATION

function selectSimulation(type,button){

  selectedSimulation = type;

  document.querySelectorAll(".sim-buttons button")
    .forEach(b=>b.classList.remove("selected"));

  button.classList.add("selected");

  $("simulationResult").textContent =
    "Selected scenario: " + type;
}

function startSimulation(){

  if(!selectedSimulation){
    alert("Select a simulation first.");
    return;
  }

  const scenarios = {

    "Heavy Rain":
    "Heavy rainfall scenario activated. Review drainage capacity, flood exposure and emergency preparedness.",

    "Heatwave":
    "Heatwave scenario activated. Review heat exposure, water demand and healthcare readiness.",

    "Earthquake":
    "Earthquake preparedness scenario activated. Review infrastructure resilience and emergency planning.",

    "Cyclone":
    "Cyclone preparedness scenario activated. Review weather warnings, evacuation planning and emergency readiness."

  };

  $("simulationResult").textContent =
    "SIMULATION: " + selectedSimulation + "\n" +
    scenarios[selectedSimulation];

}


// AI ASSISTANT DEMO

function getAnswer(question){

  const q = question.toLowerCase();

  if(q.includes("weather") || q.includes("temperature")){

    if(!currentWeather) return "Weather data is loading.";

    return currentCity + " currently has " +
      currentWeather.temperature_2m + "°C temperature, " +
      currentWeather.relative_humidity_2m + "% humidity and " +
      currentWeather.wind_speed_10m + " km/h wind speed. " +
      weatherDescription(currentWeather.weather_code);
  }

  if(q.includes("air") || q.includes("pollution")){

    if(!currentAir) return "Air quality information is unavailable.";

    return currentCity + " US AQI: " +
      currentAir.us_aqi + ". PM2.5: " +
      currentAir.pm2_5 + ". PM10: " +
      currentAir.pm10 + ". " +
      airLabel(currentAir.us_aqi);
  }

  if(q.includes("traffic")){

    return "Traffic flow is currently a demonstration indicator. A traffic provider or city traffic API is required for real-time congestion information.";
  }

  if(q.includes("water")){

    return "The water network indicator is currently a demonstration value. Municipal water sensors are required for actual monitoring.";
  }

  if(q.includes("power")){

    return "The power supply indicator is currently a demonstration value. Utility provider integration is required for actual power-grid data.";
  }

  if(q.includes("city")){

    return "Currently selected city: " +
      currentCity + ", " + currentCountry +
      ". Search another city to update the dashboard.";
  }

  return "Welcome to CITYNEXUS. Ask me about " +
    currentCity + ", weather, air quality, traffic, water or power.";
}

function askAI(){

  const input = $("aiInput");

  if(!input.value.trim()) return;

  $("aiResponse").textContent =
    getAnswer(input.value);

  input.value = "";
}

function quickAsk(topic){

  $("aiResponse").textContent =
    getAnswer(topic);
}


// ANALYTICS CHART

function drawAnalytics(data){

  const canvas = $("analytics");
  const ctx = canvas.getContext("2d");

  const width = canvas.clientWidth * 2;
  const height = 290;

  canvas.width = width;
  canvas.height = height;

  ctx.clearRect(0,0,width,height);

  const temps = data.hourly.temperature_2m.slice(0,24);
  const rain = data.hourly.precipitation_probability.slice(0,24);

  const minTemp = Math.min(...temps);
  const maxTemp = Math.max(...temps);
  const range = Math.max(1,maxTemp-minTemp);

  function plot(values,color,min,max){

    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;

    values.forEach((value,index)=>{

      const x = 12 + index * (width-24)/(values.length-1);
      const y = height-15 -
        ((value-min)/(Math.max(1,max-min)))*(height-35);

      if(index===0) ctx.moveTo(x,y);
      else ctx.lineTo(x,y);

    });

    ctx.stroke();
  }

  ctx.strokeStyle = "#25436d";
  ctx.lineWidth = 1;

  for(let i=0;i<5;i++){

    const y = 10 + i*65;

    ctx.beginPath();
    ctx.moveTo(5,y);
    ctx.lineTo(width-5,y);
    ctx.stroke();
  }

  plot(temps,"#00dfff",minTemp,maxTemp);
  plot(rain,"#ffd34d",0,100);

  $("chartCaption").textContent =
    "Cyan: temperature · Yellow: rain probability";
}


// DOWNLOAD REPORT

function downloadReport(){

  const w = currentWeather;
  const a = currentAir;

  const report = `
====================================
       CITYNEXUS CITY REPORT
====================================

City: ${currentCity}
Country: ${currentCountry}

WEATHER INFORMATION
Temperature: ${w ? w.temperature_2m+"°C" : "Unavailable"}
Humidity: ${w ? w.relative_humidity_2m+"%" : "Unavailable"}
Wind Speed: ${w ? w.wind_speed_10m+" km/h" : "Unavailable"}
Rainfall: ${w ? w.precipitation+" mm" : "Unavailable"}
Weather: ${w ? weatherDescription(w.weather_code) : "Unavailable"}

AIR QUALITY
US AQI: ${a ? a.us_aqi : "Unavailable"}
European AQI: ${a ? a.european_aqi : "Unavailable"}
PM2.5: ${a ? a.pm2_5 : "Unavailable"}
PM10: ${a ? a.pm10 : "Unavailable"}

INFRASTRUCTURE INDICATORS
Water: 98% (Demo)
Power: 97% (Demo)
Traffic: 94% (Demo)
Emergency: 96% (Demo)

Generated: ${new Date().toLocaleString()}

Note:
Weather and air-quality values are API data.
Infrastructure values are demonstration data.
====================================
`;

  const blob = new Blob([report],{
    type:"text/plain"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download =
    "CITYNEXUS_" + currentCity + "_Report.txt";

  link.click();

  setTimeout(()=>URL.revokeObjectURL(url),1000);
}


// COMPLAINTS

function complaint(){

  const issue = prompt("Describe the city problem:");

  if(issue && issue.trim()){

    alert(
      "Demo complaint recorded:\n" +
      issue +
      "\n\nConnect a secure backend to submit this officially."
    );
  }
}


// SETTINGS

function settings(){

  alert(
    "CITYNEXUS SETTINGS\n\n" +
    "Map: Interactive\n" +
    "Weather: Open-Meteo\n" +
    "Air Quality: Open-Meteo\n" +
    "Infrastructure: Demo mode"
  );
}


// CONTACT AUTHORITIES

function contactAuthorities(){

  alert(
    "Connect verified local authority contact information before deployment."
  );
}


// NAVIGATION

function go(id){

  $(id).scrollIntoView({
    behavior:"smooth",
    block:"center"
  });
}


// INITIALIZATION

async function initialize(){

  addCityZones(22.5726,88.3639);

  try{

    await loadWeather(22.5726,88.3639);

    $("message").textContent =
      "Live data loaded successfully.";

  }catch(error){

    $("message").textContent =
      "Unable to load initial weather. Check your internet connection.";

  }

}

initialize();


// PERIODIC WEATHER REFRESH

setInterval(()=>{

  loadWeather(
    cityCoordinates.lat,
    cityCoordinates.lon
  ).catch(error=>console.error(error));

},15*60*1000);


// MAP RESIZE

window.addEventListener("resize",()=>{
  map.invalidateSize();
});
