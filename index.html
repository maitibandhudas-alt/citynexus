// CITYNEXUS INTERACTIVE DASHBOARD

function updateClock(){
  document.getElementById("clock").textContent =
    new Date().toLocaleString();
}
setInterval(updateClock,1000);
updateClock();

// CITY WEATHER DEMO DATA

const cities = {
  Kolkata: [
    ["19:00","18.8°C","0%"],
    ["20:00","17.8°C","0%"],
    ["21:00","17.1°C","0%"],
    ["22:00","16.8°C","0%"],
    ["23:00","16.1°C","0%"],
    ["00:00","15.8°C","0%"],
    ["01:00","15.1°C","0%"],
    ["02:00","14.7°C","0%"]
  ],
  Haldia: [
    ["19:00","21.2°C","5%"],
    ["20:00","20.5°C","5%"],
    ["21:00","19.8°C","8%"],
    ["22:00","19.1°C","5%"],
    ["23:00","18.7°C","5%"],
    ["00:00","18.2°C","3%"],
    ["01:00","17.8°C","3%"],
    ["02:00","17.3°C","2%"]
  ],
  Tamluk: [
    ["19:00","20.1°C","2%"],
    ["20:00","19.5°C","2%"],
    ["21:00","18.9°C","0%"],
    ["22:00","18.2°C","0%"],
    ["23:00","17.8°C","0%"],
    ["00:00","17.2°C","0%"],
    ["01:00","16.8°C","0%"],
    ["02:00","16.2°C","0%"]
  ]
};

function changeCity(city){
  document.getElementById("cityName").textContent=city;

  document.getElementById("weatherData").innerHTML =
    cities[city].map(row =>
      `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`
    ).join("");

  document.querySelectorAll(".city-tabs button").forEach(button=>{
    button.classList.toggle(
      "active",
      button.textContent===city
    );
  });
}

changeCity("Kolkata");

// SIMULATION

let selectedSimulation="";

function simulate(type){
  selectedSimulation=type;
  document.getElementById("simulationResult").textContent =
    "Selected: "+type;
}

function startSimulation(){
  if(!selectedSimulation){
    alert("Please select a simulation first.");
    return;
  }

  const results={
    "Heavy Rain":"Flood monitoring activated. Check drainage and water levels.",
    "Heatwave":"Heat monitoring activated. Check healthcare and water supply.",
    "Earthquake":"Emergency preparedness simulation activated.",
    "Cyclone":"Cyclone preparedness simulation activated."
  };

  document.getElementById("simulationResult").textContent =
    results[selectedSimulation];
}

// AI ASSISTANT DEMO

function askAI(){
  const input=document.getElementById("aiInput");
  const question=input.value.trim();

  if(!question)return;

  const response=document.getElementById("aiResponse");

  response.textContent=getAnswer(question);
  input.value="";
}

function quickAsk(topic){
  document.getElementById("aiResponse").textContent =
    getAnswer(topic);
}

function getAnswer(question){
  const q=question.toLowerCase();

  if(q.includes("traffic"))
    return "Traffic monitoring demo: Road network efficiency is currently 94%.";

  if(q.includes("water"))
    return "Water network demo: System health is currently 98%.";

  if(q.includes("power") || q.includes("electricity"))
    return "Power supply demo: Grid efficiency is currently 97%.";

  if(q.includes("weather"))
    return "Weather information is displayed in the Live City Data section.";

  if(q.includes("safety") || q.includes("emergency"))
    return "Emergency readiness demo: Current safety index is 96%.";

  if(q.includes("pollution") || q.includes("air"))
    return "Air quality demo: AQI is 42, classified as Good.";

  return "Welcome to CITYNEXUS AI. I can provide demo information about traffic, water, power, weather and city safety.";
}

// ALERT

function showAlert(){
  alert(
    "CITYNEXUS ALERT\n\nFlood risk detected in Zone 4.\nThis is a demonstration alert, not a verified real-world emergency."
  );
}

// MAP

function toggleMap(){
  const map=document.getElementById("cityMap");
  map.classList.toggle("three-d");
}

// DOWNLOAD REPORT

function downloadReport(){
  const report=`
CITYNEXUS SMART CITY REPORT
---------------------------

Water Network: 98%
Power Supply: 97%
Traffic Flow: 94%
Air Quality: Good
Emergency Readiness: 96%

City: ${document.getElementById("cityName").textContent}

Generated: ${new Date().toLocaleString()}

Note: Demonstration dashboard data.
`;

  const blob=new Blob([report],{type:"text/plain"});
  const url=URL.createObjectURL(blob);

  const link=document.createElement("a");
  link.href=url;
  link.download="CITYNEXUS_Report.txt";
  link.click();

  URL.revokeObjectURL(url);
}

// CONTACT

function contactAuthorities(){
  alert(
    "Emergency Contact Demo\n\nConnect official local emergency contact information before deployment."
  );
}

// ANALYTICS CHART

function drawChart(){
  const canvas=document.getElementById("analytics");
  const ctx=canvas.getContext("2d");

  const width=canvas.width=canvas.clientWidth*2;
  const height=canvas.height=300;

  ctx.clearRect(0,0,width,height);

  ctx.strokeStyle="#29456e";
  ctx.lineWidth=1;

  for(let i=0;i<5;i++){
    let y=i*65+10;
    ctx.beginPath();
    ctx.moveTo(20,y);
    ctx.lineTo(width-10,y);
    ctx.stroke();
  }

  const datasets=[
    {color:"#00d9ff",values:[55,65,48,75,80,94,98]},
    {color:"#ffcf47",values:[70,60,75,68,82,80,85]},
    {color:"#a66cff",values:[30,40,45,60,65,72,88]}
  ];

  datasets.forEach(data=>{
    ctx.beginPath();
    ctx.strokeStyle=data.color;
    ctx.lineWidth=5;

    data.values.forEach((value,i)=>{
      const x=20+i*(width-45)/6;
      const y=height-value*2.7;

      if(i===0)ctx.moveTo(x,y);
      else ctx.lineTo(x,y);
    });

    ctx.stroke();
  });
}

window.addEventListener("resize",drawChart);
drawChart();
