/* =====================================================
   CITYNEXUS — SMART CITY INTELLIGENCE
   Main JavaScript
===================================================== */


/* ---------- ELEMENTS ---------- */

const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");

const toast = document.getElementById("toast");

const searchInput = document.getElementById("searchInput");

const alertBtn = document.getElementById("alertBtn");

const simButtons = document.querySelectorAll(".sim-btn");
const simStatus = document.getElementById("simStatus");

const aiInput = document.getElementById("aiInput");
const aiBtn = document.getElementById("aiBtn");
const aiReply = document.getElementById("aiReply");

const reportBtn = document.getElementById("reportBtn");
const mapBtn = document.getElementById("mapBtn");
const resultBtn = document.getElementById("resultBtn");
const settingsBtn = document.getElementById("settingsBtn");

const navButtons = document.querySelectorAll(".nav button");
const tabButtons = document.querySelectorAll(".tab");

const cityMap = document.getElementById("cityMap");


/* ---------- TOAST ---------- */

function showToast(message) {

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);
}


/* ---------- MOBILE MENU ---------- */

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        sidebar.classList.toggle("open");

    });

}


/* ---------- NAVIGATION ---------- */

navButtons.forEach(button => {

    button.addEventListener("click", () => {

        navButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        showToast(
            button.textContent.trim() +
            " module selected."
        );

        if (window.innerWidth <= 760) {
            sidebar.classList.remove("open");
        }

    });

});


/* ---------- SEARCH ---------- */

if (searchInput) {

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            const query = searchInput.value.trim();

            if (!query) {

                showToast("Enter a city system or location.");

                return;
            }

            showToast(
                "Searching CITYNEXUS for: " + query
            );

        }

    });

}


/* ---------- EMERGENCY ALERT ---------- */

if (alertBtn) {

    alertBtn.addEventListener("click", () => {

        showToast(
            "AI analysis started — flood risk model processing."
        );

        alertBtn.textContent = "ANALYZING...";

        alertBtn.disabled = true;

        setTimeout(() => {

            alertBtn.textContent = "ANALYSIS COMPLETE";

            showToast(
                "High drainage pressure detected in Sector 04."
            );

        }, 1600);

    });

}


/* ---------- URBAN SIMULATION ---------- */

simButtons.forEach(button => {

    button.addEventListener("click", () => {

        simButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const simulation = button.dataset.sim;

        simStatus.textContent =
            simulation +
            " scenario initialized. AI is calculating city response...";

        showToast(
            simulation +
            " simulation started."
        );

        setTimeout(() => {

            simStatus.textContent =
                simulation +
                " simulation complete — response strategy optimized.";

            showToast(
                simulation +
                " response model completed."
            );

        }, 1600);

    });

});


/* ---------- MAP INTERACTION ---------- */

if (cityMap) {

    let is3D = false;

    cityMap.addEventListener("dblclick", () => {

        is3D = !is3D;

        if (is3D) {

            cityMap.style.transform =
                "perspective(900px) rotateX(8deg)";

            cityMap.style.transition =
                "transform .6s ease";

            showToast(
                "Digital Twin switched to 3D visualization."
            );

        } else {

            cityMap.style.transform =
                "perspective(900px) rotateX(0deg)";

            showToast(
                "Digital Twin returned to 2D view."
            );

        }

    });

}


/* ---------- DATA TABS ---------- */

tabButtons.forEach(button => {

    button.addEventListener("click", () => {

        tabButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        showToast(
            button.textContent.trim() +
            " sensor data selected."
        );

    });

});


/* ---------- AI ASSISTANT ---------- */

function askCityAI() {

    if (!aiInput || !aiReply) return;

    const question =
        aiInput.value.trim().toLowerCase();

    if (!question) {

        aiReply.textContent =
            "Please enter a question.";

        return;
    }


    let response =
        "Nexus AI is analyzing current city data.";


    if (
        question.includes("water") ||
        question.includes("leak")
    ) {

        response =
            "Water network health is currently 94%. " +
            "AI monitoring indicates stable pressure " +
            "with abnormal drainage activity in Sector 04.";

    }


    else if (
        question.includes("power") ||
        question.includes("energy") ||
        question.includes("electricity")
    ) {

        response =
            "The power grid is operating at 87% health. " +
            "Current estimated central load is 68 MW.";

    }


    else if (
        question.includes("traffic") ||
        question.includes("road") ||
        question.includes("transport")
    ) {

        response =
            "Traffic flow is currently at 72%. " +
            "North Avenue is experiencing moderate density.";

    }


    else if (
        question.includes("air") ||
        question.includes("pollution") ||
        question.includes("aqi")
    ) {

        response =
            "Air quality is mostly acceptable, but the " +
            "Industrial Zone has an AQI alert at 112.";

    }


    else if (
        question.includes("rain") ||
        question.includes("flood") ||
        question.includes("emergency") ||
        question.includes("disaster")
    ) {

        response =
            "AI emergency monitoring has identified an " +
            "82% flood-risk signal in Sector 04.";

    }


    else if (
        question.includes("green") ||
        question.includes("environment") ||
        question.includes("carbon") ||
        question.includes("co2")
    ) {

        response =
            "CITYNEXUS estimates a 12.6% reduction in " +
            "CO₂ impact through optimized urban systems.";

    }


    else if (
        question.includes("city") ||
        question.includes("status")
    ) {

        response =
            "CITYNEXUS reports 91% overall infrastructure " +
            "health with 8,492 active sensors.";

    }


    aiReply.textContent = response;

}


/* ASK BUTTON */

if (aiBtn) {

    aiBtn.addEventListener("click", askCityAI);

}


/* ENTER KEY */

if (aiInput) {

    aiInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            askCityAI();

        }

    });

}


/* ---------- QUICK ACTIONS ---------- */

if (reportBtn) {

    reportBtn.addEventListener("click", () => {

        showToast(
            "Incident reporting module opened."
        );

    });

}


if (mapBtn) {

    mapBtn.addEventListener("click", () => {

        if (cityMap) {

            cityMap.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

        showToast(
            "Digital Twin opened."
        );

    });

}


if (resultBtn) {

    resultBtn.addEventListener("click", () => {

        showToast(
            "Urban analytics dashboard opened."
        );

    });

}


if (settingsBtn) {

    settingsBtn.addEventListener("click", () => {

        showToast(
            "System settings are ready."
        );

    });

}


/* ---------- LIVE CLOCK ---------- */

function updateLiveTime() {

    const now = new Date();

    const timeString =
        now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

    document.title =
        "CITYNEXUS • " +
        timeString;

}

updateLiveTime();

setInterval(updateLiveTime, 30000);


/* ---------- LIVE SENSOR EFFECT ---------- */

const markers =
    document.querySelectorAll(".marker");

setInterval(() => {

    markers.forEach(marker => {

        marker.style.opacity =
            Math.random() > 0.15 ? "1" : "0.45";

    });

}, 1800);


/* ---------- STARTUP ---------- */

console.log(
    "CITYNEXUS initialized successfully."
);

console.log(
    "Urban Intelligence Engine: ONLINE"
);
