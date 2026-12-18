// ======================================
// CITYNEXUS V3.0
// LIVE CITY WEATHER + GEOGRAPHIC MAP
// ======================================

let currentCity = "Kolkata";
let currentWeather = null;
let currentCoordinates = null;
let selectedSimulation = "";

// CLOCK

function updateClock(){
 document.getElementById("clock").textContent =
 new Date().toLocaleString();
}

setInterval(updateClock,1000);
updateClock();


// MAP INITIALIZATION

const map = L.map("map",{
 zoomControl:true
}).setView([22.5726,88.3639],12);

L.tileLayer(
 "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
 {
  attribution:'&copy; OpenStreetMap contributors',
  maxZoom:19
 }
).addTo(map);

let cityMarker = L.marker([22.5726,88.3639]).addTo(map);

cityMarker.bindPopup("Kolkata, India");


// WEATHER DESCRIPTION

function weatherDescription(code){

 const descriptions = {
 0:"Clear Sky ☀️",
 1:"Mainly Clear 🌤️",
 2:"Partly Cloudy ⛅",
 3:"Overcast ☁️",
 45:"Foggy 🌫️",
 48:"Depositing Rime Fog 🌫️",
 51:"Light Drizzle 🌧️",
 53:"Moderate Drizzle 🌧️",
 55:"Dense Drizzle 🌧️",
 61:"Slight Rain 🌦️",
 63:"Moderate Rain 🌧️",
 65:"Heavy Rain 🌧️",
 71:"Slight Snow ❄️",
 73:"Moderate Snow ❄️",
 75:"Heavy Snow ❄️",
 80:"Rain Showers 🌧️",
 81:"Moderate Rain Showers 🌧️",
 82:"Violent Rain Showers ⛈️",
 95:"Thunderstorm ⛈️",
 96:"Thunderstorm with Hail ⛈️",
 99:"Severe Thunderstorm ⛈️"
 };

 return descriptions[code] || "Weather data available";
}


// CITY SEARCH

async function searchCity(){

 const input = document
 .getElementById("citySearch")
 .value.trim();

 if(!input){
  alert("Please enter a city name.");
  return;
 }

 const button = document.querySelector(".search-area button");

 button.disabled = true;
 button.textContent = "Searching...";

 try{

  const url =
  "https://geocoding-api.open-meteo.com/v1/search?name="+
  encodeURIComponent(input)+
  "&count=1&language=en&format=json";

  const response = await fetch(url);

  if(!response.ok) throw new Error("Geocoding service unavailable.");

  const data = await response.json();

  if(!data.results || data.results.length===0){
   throw new Error("City not found. Try another city name.");
  }

  const city = data.results[0];

  currentCity = city.name;

  currentCoordinates = {
   lat:city.latitude,
   lon:city.longitude,
   country:city.country || ""
  };

  await loadWeather();

  map.setView(
   [city.latitude,city.longitude],
   12,
   {animate:true}
  );

  cityMarker.setLatLng([
   city.latitude,
   city.longitude
  ]);

  cityMarker.bindPopup(
   "<b>"+city.name+", "+
   (city.country || "")+
   "</b>"
  ).openPopup();

  document.getElementById("mapCity").textContent =
   city.name;

  document.getElementById("mapInfoCity").textContent =
   city.name+", "+(city.country || "");

  document.getElementById("alertCity").textContent =
   city.name;

  document.getElementById("weatherLocation").textContent =
   city.name+", "+(city.country || "");

  document.getElementById("message").textContent =
   "City successfully loaded.";

 }catch(error){

  document.getElementById("message").textContent =
   error.message;

  alert(error.message);

 }finally{

  button.disabled = false;
  button.textContent = "Search";

 }

}


// LIVE WEATHER API

async function loadWeather(){

 if(!currentCoordinates) return;

 const {lat,lon} = currentCoordinates;

 const url =
 "https://api.open-meteo.com/v1/forecast?"+
 "latitude="+lat+
 "&longitude="+lon+
 "&current=temperature_2m,relative_humidity_2m,"+
 "apparent_temperature,is_day,precipitation,"+
 "weather_code,wind_speed_10m"+
 "&hourly=temperature_2m,precipitation_probability"+
 "&timezone=auto&forecast_days=2";

 try{

  const response = await fetch(url);

  if(!response.ok) throw new Error("Weather service unavailable.");

  const data = await response.json();

  currentWeather = data.current;

  const w = data.current;

  document.getElementById("temperature").textContent =
   w.temperature_2m+"°C";

  document.getElementById("humidity").textContent =
   w.relative_humidity_2m+"%";

  document.getElementById("wind").textContent =
   w.wind_speed_10m+" km/h";

  const description = weatherDescription(w.weather_code);

  document.getElementById("weatherDescription").textContent =
   description;

  document.getElementById("weatherLocation").textContent =
   currentCity+", "+currentCoordinates.country+
   " | Local time: "+data.current.time.replace("T"," ");

  document.getElementById("mapInfo").innerHTML =
   "<strong>"+currentCity+"</strong><br>"+
   "🌡 "+w.temperature_2m+"°C<br>"+
   "💧 Humidity: "+w.relative_humidity_2m+"%<br>"+
   "💨 Wind: "+w.wind_speed_10m+" km/h";

  document.getElementById("alertWeather").textContent =
   description;

  document.getElementById("alertText").textContent =
   "Current weather: "+description+
   ". Temperature: "+w.temperature_2m+"°C.";

  updateWeatherAlert(w.weather_code);

  const hourly = data.hourly;
  const tbody = document.getElementById("weatherData");

  const start = hourly.time.findIndex(
   t=>t>=w.time
  );

  const firstIndex = start>=0 ? start : 0;

  let rows = "";

  for(let i=firstIndex;i<firstIndex+8 && i<hourly.time.length;i++){

   rows += `
   <tr>
    <td>${hourly.time[i].substring(11,16)}</td>
    <td>${hourly.temperature_2m[i]}°C</td>
    <td>${hourly.precipitation_probability[i] ?? "--"}%</td>
   </tr>`;

  }

  tbody.innerHTML = rows;

  // The API's weather code is not an AQI measurement.
  document.getElementById("air").textContent =
   "Unavailable";

  document.getElementById("aqi").textContent =
   "Requires air-quality API";

 }catch(error){

  document.getElementById("weatherDescription").textContent =
   "Weather unavailable";

  document.getElementById("weatherData").innerHTML =
   "<tr><td colspan='3'>Unable to load forecast.</td></tr>";

  document.getElementById("mapInfo").innerHTML =
   "Weather service unavailable.";

  throw error;
 }

}


// WEATHER ALERT

function updateWeatherAlert(code){

 const alertStatus =
 document.getElementById("alertStatus");

 if([65,82,95,96,99].includes(code)){

  alertStatus.textContent = "Severe Weather Code";

  alertStatus.style.color = "#ff5578";

 }else if([61,63,80,81,82,51,53,55].includes(code)){

  alertStatus.textContent = "Rain Conditions";

  alertStatus.style.color = "#ffd04c";

 }else{

  alertStatus.textContent = "Weather Status Updated";

  alertStatus.style.color = "#00e5a0";

 }

}


// WEATHER REFRESH

async function runWeatherCheck(){

 try{
  await loadWeather();

  document.getElementById("message").textContent =
   "Weather information refreshed.";

 }catch(error){

  document.getElementById("message").textContent =
   "Unable to refresh weather.";

 }

}


// SIMULATIONS

function simulate(type){

 selectedSimulation = type;

 document.getElementById("simulationResult").textContent =
 "Selected: "+type;

}

function startSimulation(){

 if(!selectedSimulation){
  alert("Select a simulation first.");
  return;
 }

 const results = {

 "Heavy Rain":
 "Demo: Evaluate drainage capacity, rainfall exposure and flood preparedness.",

 "Heatwave":
 "Demo: Evaluate heat exposure, cooling centres and water demand.",

 "Earthquake":
 "Demo: Evaluate infrastructure resilience and emergency preparedness.",

 "Cyclone":
 "Demo: Evaluate evacuation planning and emergency response."

 };

 document.getElementById("simulationResult").textContent =
 results[selectedSimulation];

}


// AI ASSISTANT DEMO

function getAnswer(question){

 const q=question.toLowerCase();

 if(q.includes("weather") || q.includes("temperature")){

  if(!currentWeather)
   return "Weather information is not available yet.";

  return currentCity+" currently has "+
   currentWeather.temperature_2m+"°C temperature, "+
   currentWeather.relative_humidity_2m+
   "% humidity and wind speed of "+
   currentWeather.wind_speed_10m+" km/h.";
 }

 if(q.includes("traffic"))
  return "Traffic readings are demonstration values. Connect a traffic data provider for live traffic information.";

 if(q.includes("water"))
  return "Water network health is currently displayed as a demonstration indicator.";

 if(q.includes("power"))
  return "Power supply readings are demonstration values until connected to a utility data source.";

 if(q.includes("air") || q.includes("pollution"))
  return "Live air-quality measurements require an air-quality data provider.";

 if(q.includes("city"))
  return "Current selected city: "+currentCity+". You can search for another city using the search bar.";

 return "Welcome to CITYNEXUS! Ask about weather, temperature, traffic, water, power or city information.";

}

function askAI(){

 const input=document.getElementById("aiInput");

 if(!input.value.trim()) return;

 document.getElementById("aiResponse").textContent =
 getAnswer(input.value);

 input.value="";

}

function quickAsk(topic){

 document.getElementById("aiResponse").textContent =
 getAnswer(topic);

}


// MAP NAVIGATION

function goToMap(){

 document.getElementById("map").scrollIntoView({
  behavior:"smooth",
  block:"center"
 });

}

function goToSimulation(){

 document.getElementById("simulation").scrollIntoView({
  behavior:"smooth"
 });

}

function goToAnalytics(){

 document.getElementById("analytics").scrollIntoView({
  behavior:"smooth"
 });

}

function goToAI(){

 document.getElementById("assistant").scrollIntoView({
  behavior:"smooth"
 });

}


// REPORT DOWNLOAD

function downloadReport(){

 const report = `
CITYNEXUS SMART CITY REPORT
===========================

City: ${currentCity}

Temperature: ${
 currentWeather ? currentWeather.temperature_2m+"°C" : "Unavailable"
}

Humidity: ${
 currentWeather ? currentWeather.relative_humidity_2m+"%" : "Unavailable"
}

Wind Speed: ${
 currentWeather ? currentWeather.wind_speed_10m+" km/h" : "Unavailable"
}

Weather: ${
 currentWeather ? weatherDescription(currentWeather.weather_code) : "Unavailable"
}

Generated: ${new Date().toLocaleString()}

Note:
Weather data from Open-Meteo.
Infrastructure indicators are demonstrations.
`;

 const blob=new Blob([report],{
  type:"text/plain"
 });

 const url=URL.createObjectURL(blob);

 const link=document.createElement("a");

 link.href=url;
 link.download="CITYNEXUS_City_Report.txt";

 link.click();

 URL.revokeObjectURL(url);

}


// OTHER ACTIONS

function showComplaint(){

 const issue=prompt("Describe the city problem:");

 if(issue){

  alert(
   "Demo complaint received:\n"+issue+
   "\n\nConnect a complaint management backend to submit it officially."
  );

 }

}

function showSettings(){

 alert("CITYNEXUS Settings\n\nDashboard configuration demonstration.");

}

function contactAuthorities(){

 alert(
  "Connect verified local emergency contact information before deployment."
 );

}


// ANALYTICS CHART

function drawChart(){

 const canvas=document.getElementById("analytics");

 const ctx=canvas.getContext("2d");

 const width=canvas.width=canvas.clientWidth*2;
 const height=canvas.height=300;

 ctx.clearRect(0,0,width,height);

 ctx.strokeStyle="#24436d";
 ctx.lineWidth=1;

 for(let i=0;i<5;i++){

  const y=20+i*65;

  ctx.beginPath();
  ctx.moveTo(10,y);
  ctx.lineTo(width-10,y);
  ctx.stroke();

 }

 const datasets=[
  {color:"#00dfff",values:[55,65,48,75,80,94,98]},
  {color:"#ffd04c",values:[70,60,75,68,82,80,85]},
  {color:"#a66cff",values:[30,40,45,60,65,72,88]}
 ];

 datasets.forEach(data=>{

  ctx.beginPath();
  ctx.strokeStyle=data.color;
  ctx.lineWidth=5;

  data.values.forEach((value,i)=>{

   const x=15+i*(width-35)/6;
   const y=height-value*2.7;

   if(i===0)ctx.moveTo(x,y);
   else ctx.lineTo(x,y);

  });

  ctx.stroke();

 });

}

window.addEventListener("resize",drawChart);


// INITIAL CITY

async function initialize(){

 currentCoordinates={
  lat:22.5726,
  lon:88.3639,
  country:"India"
 };

 await loadWeather();

 drawChart();

}

initialize().catch(error=>{
 console.error("Initialization error:",error);
});


// REFRESH WEATHER EVERY 15 MINUTES

setInterval(()=>{
 loadWeather().catch(console.error);
},15*60*1000);
