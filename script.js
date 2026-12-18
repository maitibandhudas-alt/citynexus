const toast = document.getElementById("toast");

const sidebar = document.getElementById("sidebar");


/* =========================
   TOAST MESSAGE
========================= */

function showToast(message) {

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {

    toast.classList.remove("show");

  }, 2600);

}


/* =========================
   MOBILE MENU
========================= */

document
  .getElementById("menuBtn")
  ?.addEventListener("click", () => {

    sidebar.classList.toggle("open");

  });


/* =========================
   SIDEBAR NAVIGATION
========================= */

document
  .querySelectorAll(".nav button")
  .forEach((btn) => {

    btn.addEventListener("click", () => {

      document
        .querySelectorAll(".nav button")
        .forEach((button) => {

          button.classList.remove("active");

        });


      btn.classList.add("active");


      showToast(
        `${btn.textContent.trim()} section selected`
      );


      if (window.innerWidth <= 760) {

        sidebar.classList.remove("open");

      }

    });

  });


/* =========================
   SIMULATION BUTTONS
========================= */

document
  .querySelectorAll(".sim-buttons button")
  .forEach((btn) => {

    btn.addEventListener("click", () => {

      document
        .querySelectorAll(".sim-buttons button")
        .forEach((button) => {

          button.classList.remove("selected");

        });


      btn.classList.add("selected");


      showToast(
        `${btn.textContent.trim()} scenario selected`
      );

    });

  });


/* =========================
   START SIMULATION
========================= */

document
  .getElementById("simulateBtn")
  ?.addEventListener("click", () => {

    const btn =
      document.getElementById("simulateBtn");

    const oldText =
      btn.textContent;


    btn.textContent =
      "⏳ Running Simulation...";

    btn.disabled = true;


    setTimeout(() => {

      btn.textContent =
        "✓ Simulation Complete";


      showToast(
        "Simulation completed successfully"
      );


      setTimeout(() => {

        btn.textContent =
          oldText;

        btn.disabled = false;

      }, 1600);

    }, 1200);

  });


/* =========================
   AI ALERT DETAILS
========================= */

document
  .getElementById("detailsBtn")
  ?.addEventListener("click", () => {

    showToast(
      "Zone 4: high flood risk — drainage and hospital alerts recommended."
    );

  });


/* =========================
   SEARCH
========================= */

document
  .getElementById("search")
  ?.addEventListener("input", (event) => {

    const value =
      event.target.value.trim();


    if (value.length > 2) {

      showToast(
        `Searching for "${value}"...`
      );

    }

  });


/* =========================
   2D / 3D TOGGLE
========================= */

document
  .querySelectorAll(".toggle button")
  .forEach((btn) => {

    btn.addEventListener("click", () => {

      document
        .querySelectorAll(".toggle button")
        .forEach((button) => {

          button.classList.remove("active");

        });


      btn.classList.add("active");


      showToast(
        `${btn.textContent} city view selected`
      );

    });

  });


/* =========================
   CITY DATA TABS
========================= */

document
  .querySelectorAll(".tabs button")
  .forEach((btn) => {

    btn.addEventListener("click", () => {

      const group =
        btn.parentElement;


      group
        .querySelectorAll("button")
        .forEach((button) => {

          button.classList.remove("active");

        });


      btn.classList.add("active");


      const name =
        btn.textContent.trim();


      if (
        [
          "Kolkata",
          "Haldia",
          "Tamluk",
          "Other Zones"
        ].includes(name)
      ) {

        showToast(
          `${name} live data selected`
        );

      }

    });

  });


/* =========================
   WEATHER DATA
========================= */

const weather = [

  ["19:00", "18.8°C", "0%"],

  ["20:00", "17.8°C", "0%"],

  ["21:00", "17.1°C", "0%"],

  ["22:00", "16.8°C", "0%"],

  ["23:00", "16.4°C", "0%"],

  ["00:00", "16.1°C", "0%"],

  ["01:00", "15.8°C", "0%"],

  ["02:00", "14.7°C", "0%"]

];


const weatherRows =
  document.getElementById("weatherRows");


if (weatherRows) {

  weatherRows.innerHTML =

    weather
      .map((row) => {

        return `
          <tr>
            <td>${row[0]}</td>
            <td>${row[1]}</td>
            <td>${row[2]}</td>
          </tr>
        `;

      })
      .join("");

}


/* =========================
   QUICK ACTIONS
========================= */

document
  .querySelectorAll(".quick button")
  .forEach((btn) => {

    btn.addEventListener("click", () => {

      showToast(
        btn.textContent.trim()
      );

    });

  });


/* =========================
   MAP ZOOM BUTTONS
========================= */

document
  .querySelectorAll(".zoom button")
  .forEach((btn) => {

    btn.addEventListener("click", () => {

      let action;


      if (btn.textContent === "+") {

        action = "zoomed in";

      }

      else if (btn.textContent === "−") {

        action = "zoomed out";

      }

      else {

        action = "centered";

      }


      showToast(
        `Map ${action}`
      );

    });

  });
