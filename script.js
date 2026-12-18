// CITYNEXUS v2.0
// Interactive frontend controls

const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
  }, 2500);
}


// MOBILE SIDEBAR

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}


// SIDEBAR NAVIGATION

document.querySelectorAll(".nav button").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".nav button")
      .forEach(item => item.classList.remove("active"));

    button.classList.add("active");

    showToast(button.innerText.trim() + " selected");

  });

});


// SIMULATION BUTTONS

let selectedSimulation = "Heavy Rain";

document.querySelectorAll("[data-sim]").forEach(button => {

  button.addEventListener("click", () => {

    selectedSimulation = button.dataset.sim;

    document.querySelectorAll("[data-sim]")
      .forEach(item => item.style.borderColor = "#204665");

    button.style.borderColor = "#20d9ff";

    showToast(selectedSimulation + " simulation selected");

  });

});


const simulateBtn = document.getElementById("simulateBtn");

simulateBtn.addEventListener("click", () => {

  simulateBtn.textContent = "⏳ Running Simulation...";

  setTimeout(() => {

    simulateBtn.textContent = "✓ Simulation Complete";

    showToast(
      selectedSimulation +
      " simulation completed successfully"
    );

  }, 1500);

});


// AI ASSISTANT

const askAI = document.getElementById("askAI");
const aiQuestion = document.getElementById("aiQuestion");
const aiAnswer = document.getElementById("aiAnswer");

askAI.addEventListener("click", () => {

  const question = aiQuestion.value.trim();

  if (!question) {
    aiAnswer.textContent = "Please enter a question.";
    return;
  }

  const q = question.toLowerCase();

  if (q.includes("water")) {

    aiAnswer.textContent =
      "Water network is currently healthy at 98%.";

  } else if (q.includes("traffic")) {

    aiAnswer.textContent =
      "Traffic flow is currently stable at 94%.";

  } else if (q.includes("power")) {

    aiAnswer.textContent =
      "Power supply is operating at 97%.";

  } else if (q.includes("flood")) {

    aiAnswer.textContent =
      "AI has detected high flood risk in Zone 4.";

  } else {

    aiAnswer.textContent =
      "City systems are currently operating normally.";

  }

});


// CITIZEN COMPLAINT

const complaintBtn = document.getElementById("complaintBtn");

complaintBtn.addEventListener("click", () => {

  const location =
    document.getElementById("complaintLocation").value.trim();

  const type =
    document.getElementById("complaintType").value;

  if (!location) {

    showToast("Please enter the location");

    return;
  }

  showToast(
    "Complaint submitted: " +
    type +
    " at " +
    location
  );

  document.getElementById("complaintLocation").value = "";

});


// AI ALERT DETAILS

document.getElementById("detailsBtn")
  .addEventListener("click", () => {

    showToast(
      "Zone 4 requires drainage monitoring and emergency preparation."
    );

  });


// WEATHER DATA

const weather = [
  ["19:00", "18.3°C", "0%"],
  ["20:00", "17.8°C", "0%"],
  ["21:00", "17.1°C", "5%"],
  ["22:00", "16.8°C", "10%"],
  ["23:00", "16.4°C", "10%"],
  ["00:00", "16.1°C", "5%"]
];

const weatherRows =
  document.getElementById("weatherRows");

weather.forEach(row => {

  const tr = document.createElement("tr");

  row.forEach(value => {

    const td = document.createElement("td");

    td.textContent = value;

    tr.appendChild(td);

  });

  weatherRows.appendChild(tr);

});


// SEARCH

const search = document.getElementById("search");

search.addEventListener("input", () => {

  const value = search.value.toLowerCase();

  if (value.includes("water")) {

    showToast("Water Network: 98% healthy");

  } else if (value.includes("power")) {

    showToast("Power Supply: 97% stable");

  } else if (value.includes("traffic")) {

    showToast("Traffic Flow: 94% smooth");

  }

});


// QUICK ACTIONS

document.getElementById("reportBtn")
  .addEventListener("click", () => {

    showToast("City report prepared successfully");

  });


document.getElementById("mapBtn")
  .addEventListener("click", () => {

    showToast("Full city map mode activated");

  });


document.getElementById("resultBtn")
  .addEventListener("click", () => {

    showToast("Simulation results are ready");

  });


document.getElementById("settingsBtn")
  .addEventListener("click", () => {

    showToast("Settings panel opened");

  });


// 2D / 3D TOGGLE

document.querySelectorAll(".toggle button")
  .forEach(button => {

    button.addEventListener("click", () => {

      document.querySelectorAll(".toggle button")
        .forEach(item =>
          item.classList.remove("active")
        );

      button.classList.add("active");

      showToast(
        button.textContent + " city view selected"
      );

    });

  });
