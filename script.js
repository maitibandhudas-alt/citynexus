/* =========================================
   CITYNEXUS JAVASCRIPT
   ========================================= */


/* CLOCK */

function updateClock() {

    const clock = document.getElementById("clock");

    if (!clock) return;

    const now = new Date();

    clock.textContent =
        now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
}

updateClock();

setInterval(updateClock, 1000);



/* TOAST MESSAGE */

function showToast(message) {

    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function () {

        toast.classList.remove("show");

    }, 2500);
}



/* NAVIGATION */

function selectTab(button, name) {

    const buttons =
        document.querySelectorAll(".nav button");

    buttons.forEach(function (btn) {

        btn.classList.remove("active");

    });

    button.classList.add("active");

    showToast(name + " module selected");

}



/* CHANGE VALUE */

function changeMetric(id, barId, min, max) {

    const value =
        Math.floor(
            Math.random() * (max - min + 1)
        ) + min;

    const valueElement =
        document.getElementById(id);

    const barElement =
        document.getElementById(barId);

    if (valueElement) {

        valueElement.textContent =
            value + "%";

    }

    if (barElement) {

        barElement.style.setProperty(
            "--width",
            value + "%"
        );

    }

}



/* REFRESH CITY */

function refreshCity() {

    changeMetric(
        "water",
        "waterBar",
        94,
        99
    );

    changeMetric(
        "power",
        "powerBar",
        93,
        99
    );

    changeMetric(
        "traffic",
        "trafficBar",
        88,
        97
    );

    changeMetric(
        "emergency",
        "emergencyBar",
        91,
        99
    );

    showToast(
        "Synthetic city data refreshed"
    );

}



/* RUN SIMULATION */

function runSimulation() {

    const city =
        document.getElementById("city");

    showToast(
        "⚡ Simulation running..."
    );

    if (city) {

        city.style.filter =
            "brightness(1.4) saturate(1.4)";

        setTimeout(function () {

            city.style.filter = "";

        }, 1500);

    }

    refreshCity();

}



/* EMERGENCY ALERT */

function triggerAlert() {

    const alertText =
        document.getElementById("alertText");

    if (alertText) {

        alertText.textContent =
            "Synthetic emergency scenario activated. Zone 4 requires drainage inspection and response-team review.";

    }

    showToast(
        "⚠️ Synthetic safety alert activated"
    );

}



/* SCENARIOS */

function scenario(type) {

    const alertText =
        document.getElementById("alertText");

    if (type === "Heavy Rain") {

        alertText.textContent =
            "Heavy rain scenario activated. Drainage capacity and flood risk are being simulated.";

    }


    if (type === "Heat Wave") {

        alertText.textContent =
            "Heat wave scenario activated. Power demand and cooling load are being simulated.";

    }


    if (type === "Emergency Surge") {

        alertText.textContent =
            "Emergency surge scenario activated. Response capacity is being simulated.";

    }


    showToast(
        "Scenario started: " + type
    );

}



/* 2D / 3D MODE */

function cityMode() {

    const city =
        document.getElementById("city");

    if (!city) return;


    if (city.dataset.mode === "3d") {

        city.style.transform =
            "none";

        city.dataset.mode =
            "2d";

        showToast(
            "2D city mode enabled"
        );

    } else {

        city.style.transform =
            "perspective(700px) rotateX(8deg) scale(.98)";

        city.style.transition =
            "transform 0.5s";

        city.dataset.mode =
            "3d";

        showToast(
            "3D city mode enabled"
        );

    }

}
