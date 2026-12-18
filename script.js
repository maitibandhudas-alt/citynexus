  /* =========================================================
   CITYNEXUS v2.0
   Interactive Smart City Dashboard
========================================================= */

const toast = document.getElementById("toast");

function showToast(message){

  toast.textContent = message;
  toast.style.display = "block";

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(()=>{
    toast.style.display = "none";
  },2500);
}


/* =========================================================
   MOBILE SIDEBAR
========================================================= */

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

if(menuBtn){

  menuBtn.addEventListener("click",()=>{

    sidebar.classList.toggle("open");

  });

}


/* =========================================================
   SIDEBAR NAVIGATION
========================================================= */

document.querySelectorAll(".nav button").forEach(button=>{

  button.addEventListener("click",()=>{

    document.querySelectorAll(".nav button")
      .forEach(item=>item.classList.remove("active"));

    button.classList.add("active");

    showToast(
      button.textContent.trim() + " selected"
    );

    if(window.innerWidth < 700){
      sidebar.classList.remove("open");
    }

  });

});


/* =========================================================
   SIMULATION
========================================================= */

let selectedSimulation = "Heavy Rain";

document.querySelectorAll("[data-sim]").forEach(button=>{

  button.addEventListener("click",()=>{

    selectedSimulation = button.dataset.sim;

    document.querySelectorAll("[data-sim]").forEach(item=>{
      item.style.borderColor = "#204862";
    });

    button.style.borderColor = "#16d9ff";

    showToast(
      selectedSimulation + " simulation selected"
    );

  });

});


const simulateBtn =
  document.getElementById("simulateBtn");

simulateBtn.addEventListener("click",()=>{

  simulateBtn.disabled = true;
  simulateBtn.textContent = "⏳ Running...";

  setTimeout(()=>{

    simulateBtn.disabled = false;
    simulateBtn.textContent = "✓ Simulation Complete";

    showToast(
      selectedSimulation +
      " simulation completed successfully"
    );

  },1600);

});


/* =========================================================
   AI ASSISTANT
========================================================= */

const askAI =
  document.getElementById("askAI");

const aiQuestion =
  document.getElementById("aiQuestion");

const aiAnswer =
  document.getElementById("aiAnswer");


askAI.addEventListener("click",()=>{

  const question =
    aiQuestion.value.trim().toLowerCase();

  if(!question){

    aiAnswer.textContent =
      "Please enter a question.";

    return;
  }


  if(question.includes("water")){

    aiAnswer.textContent =
      "Water network is healthy at 98%. No major leakage detected.";

  }

  else if(question.includes("power")){

    aiAnswer.textContent =
      "Power supply is stable at 97%.";

  }

  else if(question.includes("traffic")){

    aiAnswer.textContent =
      "Traffic flow is currently smooth at 94%.";

  }

  else if(
    question.includes("flood") ||
    question.includes("rain")
  ){

    aiAnswer.textContent =
      "High flood risk has been detected in Zone 4. Drainage monitoring is recommended.";

  }

  else if(question.includes("air")){

    aiAnswer.textContent =
      "Air quality is currently Good with AQI around 42.";

  }

  else{

    aiAnswer.textContent =
      "City systems are operating normally. I can help with water, power, traffic, air quality and emergency alerts.";

  }

});


/* =========================================================
   CITIZEN COMPLAINT
========================================================= */

const complaintBtn =
  document.getElementById("complaintBtn");

complaintBtn.addEventListener("click",()=>{

  const type =
    document.getElementById("complaintType").value;

  const location =
    document.getElementById("complaintLocation").value.trim();


  if(!location){

    showToast("Please enter the location.");

    return;
  }


  showToast(
    "✓ " + type +
    " complaint submitted for " +
    location
  );


  document.getElementById(
    "complaintLocation"
  ).value = "";

});


/* =========================================================
   WEATHER DATA
========================================================= */

const weatherData = [

  ["19:00","18.3°C","0%"],
  ["20:00","17.8°C","0%"],
  ["21:00","17.1°C","5%"],
  ["22:00","16.8°C","10%"],
  ["23:00","16.4°C","10%"],
  ["00:00","16.1°C","5%"]

];


const weatherRows =
  document.getElementById("weatherRows");


weatherData.forEach(row=>{

  const tr =
    document.createElement("tr");

  row.forEach(value=>{

    const td =
      document.createElement("td");

    td.textContent = value;

    tr.appendChild(td);

  });

  weatherRows.appendChild(tr);

});


/* =========================================================
   SEARCH
========================================================= */

const search =
  document.getElementById("search");

search.addEventListener("keydown",(event)=>{

  if(event.key !== "Enter") return;

  const value =
    search.value.trim().toLowerCase();

  if(!value) return;


  if(value.includes("water")){

    showToast(
      "Water Network: 98% • Healthy"
    );

  }

  else if(value.includes("power")){

    showToast(
      "Power Grid: 97% • Stable"
    );

  }

  else if(value.includes("traffic")){

    showToast(
      "Traffic Flow: 94% • Smooth"
    );

  }

  else if(value.includes("zone 4")){

    showToast(
      "Zone 4 • Flood Risk: HIGH"
    );

  }

  else{

    showToast(
      "Searching CITYNEXUS for: " + value
    );

  }

});


/* =========================================================
   AI ALERT
========================================================= */

document
  .getElementById("detailsBtn")
  .addEventListener("click",()=>{

    showToast(
      "Zone 4: drainage overflow detected. Emergency monitoring activated."
    );

  });


/* =========================================================
   GREEN REPORT
========================================================= */

document
  .getElementById("greenBtn")
  .addEventListener("click",()=>{

    showToast(
      "Green report: 12.5 tons CO₂ reduced • 4.2M litres saved."
    );

  });


/* =========================================================
   QUICK ACTIONS
========================================================= */

document
  .getElementById("reportBtn")
  .addEventListener("click",()=>{

    showToast(
      "✓ City report generated successfully."
    );

  });


document
  .getElementById("mapBtn")
  .addEventListener("click",()=>{

    showToast(
      "🗺 Full city map mode activated."
    );

  });


document
  .getElementById("resultBtn")
  .addEventListener("click",()=>{

    showToast(
      "📊 Simulation results are ready."
    );

  });


document
  .getElementById("settingsBtn")
  .addEventListener("click",()=>{

    showToast(
      "⚙ Settings panel selected."
    );

  });


/* =========================================================
   2D / 3D VIEW
========================================================= */

document
  .querySelectorAll(".mode button")
  .forEach(button=>{

    button.addEventListener("click",()=>{

      document
        .querySelectorAll(".mode button")
        .forEach(item=>{
          item.classList.remove("active");
        });

      button.classList.add("active");

      showToast(
        button.textContent + " city view selected"
      );

    });

  });


/* =========================================================
   LIVE STATUS EFFECT
========================================================= */

setInterval(()=>{

  const live =
    document.querySelector(".live");

  if(live){

    live.style.opacity =
      live.style.opacity === "0.45"
        ? "1"
        : "0.45";

  }

},1000);
