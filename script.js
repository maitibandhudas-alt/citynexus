// ======================================================
// CITYNEXUS - CITY INTELLIGENCE DASHBOARD
// ======================================================

// ------------------------------------------------------
// CITY IMAGE
// ------------------------------------------------------
const CITY_IMG = "./assets/city.jpg";

// ------------------------------------------------------
// CITY DATA
// ------------------------------------------------------
const cityData = {
    name: "CityNexus",
    population: 1240000,
    temperature: 28,
    airQuality: 72,
    waterLevel: 64,
    traffic: 48,
    energy: 76,
    safety: 89
};

// ------------------------------------------------------
// START APPLICATION
// ------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {

    initializeCityImage();
    initializeDashboard();
    initializeButtons();
    initializeClock();
    initializeSimulation();

});

// ------------------------------------------------------
// CITY BACKGROUND IMAGE
// ------------------------------------------------------
function initializeCityImage() {

    const background = document.querySelector(".city-background");

    if (background) {
        background.style.backgroundImage =
            `linear-gradient(rgba(5,10,20,0.45), rgba(5,10,20,0.75)),
             url("${CITY_IMG}")`;
    }

    const cityImage = document.querySelector("#cityImage");

    if (cityImage) {
        cityImage.src = CITY_IMG;
    }
}

// ------------------------------------------------------
// DASHBOARD VALUES
// ------------------------------------------------------
function initializeDashboard() {

    updateElement("population", formatNumber(cityData.population));
    updateElement("temperature", cityData.temperature + "°C");
    updateElement("airQuality", cityData.airQuality);
    updateElement("waterLevel", cityData.waterLevel + "%");
    updateElement("traffic", cityData.traffic + "%");
    updateElement("energy", cityData.energy + "%");
    updateElement("safety", cityData.safety + "%");

}

// ------------------------------------------------------
// SAFE ELEMENT UPDATE
// ------------------------------------------------------
function updateElement(id, value) {

    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }

}

// ------------------------------------------------------
// NUMBER FORMAT
// ------------------------------------------------------
function formatNumber(number) {

    return new Intl.NumberFormat("en-IN").format(number);

}

// ------------------------------------------------------
// LIVE CLOCK
// ------------------------------------------------------
function initializeClock() {

    const clock = document.getElementById("cityClock");

    if (!clock) return;

    function updateClock() {

        const now = new Date();

        clock.textContent = now.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });

    }

    updateClock();

    setInterval(updateClock, 1000);

}

// ------------------------------------------------------
// BUTTONS
// ------------------------------------------------------
function initializeButtons() {

    // Simulation button
    const simulationButton =
        document.getElementById("simulationButton");

    if (simulationButton) {

        simulationButton.addEventListener("click", () => {

            runCitySimulation();

        });

    }


    // Emergency button
    const emergencyButton =
        document.getElementById("emergencyButton");

    if (emergencyButton) {

        emergencyButton.addEventListener("click", () => {

            showNotification(
                "Emergency monitoring activated."
            );

        });

    }


    // Refresh button
    const refreshButton =
        document.getElementById("refreshButton");

    if (refreshButton) {

        refreshButton.addEventListener("click", () => {

            refreshCityData();

        });

    }

}

// ------------------------------------------------------
// CITY SIMULATION
// ------------------------------------------------------
function initializeSimulation() {

    const simulationStatus =
        document.getElementById("simulationStatus");

    if (simulationStatus) {

        simulationStatus.textContent =
            "City systems online";

    }

}

// ------------------------------------------------------
// RUN SIMULATION
// ------------------------------------------------------
function runCitySimulation() {

    showNotification("Running city simulation...");

    setTimeout(() => {

        const traffic =
            randomNumber(20, 85);

        const air =
            randomNumber(45, 95);

        const water =
            randomNumber(40, 90);

        const energy =
            randomNumber(50, 95);

        updateElement(
            "traffic",
            traffic + "%"
        );

        updateElement(
            "airQuality",
            air
        );

        updateElement(
            "waterLevel",
            water + "%"
        );

        updateElement(
            "energy",
            energy + "%"
        );

        showNotification(
            "Simulation completed successfully."
        );

    }, 1200);

}

// ------------------------------------------------------
// REFRESH CITY DATA
// ------------------------------------------------------
function refreshCityData() {

    cityData.temperature =
        randomNumber(24, 34);

    cityData.airQuality =
        randomNumber(50, 95);

    cityData.waterLevel =
        randomNumber(45, 90);

    cityData.traffic =
        randomNumber(20, 85);

    cityData.energy =
        randomNumber(50, 95);

    cityData.safety =
        randomNumber(75, 99);

    updateElement(
        "temperature",
        cityData.temperature + "°C"
    );

    updateElement(
        "airQuality",
        cityData.airQuality
    );

    updateElement(
        "waterLevel",
        cityData.waterLevel + "%"
    );

    updateElement(
        "traffic",
        cityData.traffic + "%"
    );

    updateElement(
        "energy",
        cityData.energy + "%"
    );

    updateElement(
        "safety",
        cityData.safety + "%"
    );

    showNotification(
        "City data updated."
    );

}

// ------------------------------------------------------
// RANDOM NUMBER
// ------------------------------------------------------
function randomNumber(min, max) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;

}

// ------------------------------------------------------
// NOTIFICATION
// ------------------------------------------------------
function showNotification(message) {

    let notification =
        document.getElementById("cityNotification");

    if (!notification) {

        notification =
            document.createElement("div");

        notification.id =
            "cityNotification";

        notification.style.position =
            "fixed";

        notification.style.bottom =
            "25px";

        notification.style.right =
            "25px";

        notification.style.padding =
            "14px 20px";

        notification.style.borderRadius =
            "12px";

        notification.style.background =
            "rgba(10,20,35,0.95)";

        notification.style.color =
            "white";

        notification.style.fontFamily =
            "Arial, sans-serif";

        notification.style.fontSize =
            "14px";

        notification.style.zIndex =
            "99999";

        notification.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.3)";

        document.body.appendChild(
            notification
        );

    }

    notification.textContent =
        message;

    notification.style.opacity = "1";

    setTimeout(() => {

        notification.style.opacity = "0";

    }, 2500);

}

// ------------------------------------------------------
// EXPORT DATA
// ------------------------------------------------------
function exportCityData() {

    const data = {

        city: cityData.name,

        population: cityData.population,

        temperature:
            cityData.temperature,

        airQuality:
            cityData.airQuality,

        waterLevel:
            cityData.waterLevel,

        traffic:
            cityData.traffic,

        energy:
            cityData.energy,

        safety:
            cityData.safety,

        generatedAt:
            new Date().toISOString()

    };

    const blob =
        new Blob(
            [JSON.stringify(data, null, 2)],
            {
                type: "application/json"
            }
        );

    const url =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    link.href = url;

    link.download =
        "citynexus-data.json";

    link.click();

    URL.revokeObjectURL(url);

}

// ------------------------------------------------------
// GLOBAL ACCESS
// ------------------------------------------------------
window.CityNexus = {

    data: cityData,

    simulate: runCitySimulation,

    refresh: refreshCityData,

    exportData: exportCityData,

    notify: showNotification

};
