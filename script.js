/* =========================================
   CITYNEXUS v2.0
   Smart City Intelligence Dashboard
   ========================================= */

// ELEMENT SELECTOR
const $ = id => document.getElementById(id);

let currentCity = "Kolkata";
let currentPlace = {
    lat: 22.5726,
    lon: 88.3639
};

let weatherData = null;
let airData = null;
let map = null;
let marker = null;
let chart = null;
let selectedScenario = "Heavy Rain";

// CITY COORDINATES
const cities = {
    Kolkata: [22.5726, 88.3639],
    Haldia: [22.0667, 88.0698],
    Tamluk: [22.3000, 87.9167]
};

// =========================================
// CLOCK
// =========================================

function updateClock() {
    const clock = $("clock");

    if (clock) {
        clock.textContent =
            new Date().toLocaleString("en-IN");
    }
}

updateClock();
setInterval(updateClock, 1000);

// =========================================
// MODAL
// =========================================

function showModal(title, message) {
    $("modalTitle").textContent = title;
    $("modalBody").innerHTML = message;
    $("modal").classList.add("show");
}

$("closeModal").addEventListener("click", () => {
    $("modal").classList.remove("show");
});

$("modal").addEventListener("click", event => {
    if (event.target === $("modal")) {
        $("modal").classList.remove("show");
    }
});

// =========================================
// MAP INITIALIZATION
// =========================================

function initializeMap() {
    if (!window.L) {
        $("map").innerHTML =
            "Map unavailable. Check your internet connection.";
        return;
    }

    map = L.map("map", {
        zoomControl: false
    }).setView(
        [currentPlace.lat, currentPlace.lon],
        11
    );

    L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        {
            attribution: "© OpenStreetMap © CARTO",
            subdomains: "abcd",
            maxZoom: 19
        }
    ).addTo(map);

    marker = L.marker([
        currentPlace.lat,
        currentPlace.lon
    ]).addTo(map);

    marker.bindPopup(currentCity).openPopup();

    addZones();
}

// =========================================
// CITY ZONE MARKERS
// =========================================

function addZones() {
    if (!map) return;

    const zones = [
        [0.025, 0.020],
        [-0.020, 0.035],
        [0.012, -0.030],
        [-0.030, -0.025],
        [0.045, -0.010]
    ];

    zones.forEach((offset, index) => {
        L.circleMarker(
            [
                currentPlace.lat + offset[0],
                currentPlace.lon + offset[1]
            ],
            {
                radius: 7,
                color: "#19caff",
                fillColor: "#087cff",
                fillOpacity: 0.5
            }
        )
        .addTo(map)
        .bindPopup("City Zone " + (index + 1));
    });
}

// =========================================
// CHANGE CITY
// =========================================

function changeCity(name, latitude, longitude) {
    currentCity = name;

    currentPlace = {
        lat: Number(latitude),
        lon: Number(longitude)
    };

    $("mapCity").textContent = name;
    $("weatherStatus").textContent = "Updating...";

    if (map) {
        map.setView(
            [currentPlace.lat, currentPlace.lon],
            11
        );

        marker.setLatLng([
            currentPlace.lat,
            currentPlace.lon
        ]);

        marker.bindPopup(name);

        addZones();
    }

    loadWeather();
    loadAirQuality();
}

// =========================================
// WORLDWIDE CITY SEARCH
// =========================================

async function searchCity() {
    const city = $("citySearch").value.trim();

    if (!city) {
        showModal("City Search", "<p>Please enter a city name.</p>");
        return;
    }

    $("weatherStatus").textContent = "Searching...";

    try {
        const response = await fetch(
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
            encodeURIComponent(city) +
            "&count=1&language=en&format=json"
        );

        if (!response.ok) {
            throw new Error("City search service unavailable.");
        }

        const result = await response.json();

        if (!result.results || result.results.length === 0) {
            throw new Error("City not found. Try another name.");
        }

        const place = result.results[0];

        changeCity(
            place.name,
            place.latitude,
            place.longitude
        );

        $("citySearch").value = "";

    } catch (error) {
        $("weatherStatus").textContent = "Search failed";

        showModal(
            "Search Error",
            "<p>" + error.message + "</p>"
        );
    }
}

$("searchBtn").addEventListener("click", searchCity);

$("citySearch").addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchCity();
    }
});

// =========================================
// LIVE WEATHER DATA
// =========================================

async function loadWeather() {
    try {
        const url =
            "https://api.open-meteo.com/v1/forecast" +
            "?latitude=" + currentPlace.lat +
            "&longitude=" + currentPlace.lon +
            "&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,weather_code,wind_speed_10m" +
            "&hourly=temperature_2m,precipitation_probability" +
            "&forecast_days=1&timezone=auto";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Weather data unavailable.");
        }

        weatherData = await response.json();

        displayWeather();

        $("weatherStatus").textContent = "Live weather";

        $("dataSource").textContent =
            "Source: Open-Meteo | Updated " +
            new Date().toLocaleTimeString();

    } catch (error) {
        $("weatherStatus").textContent = "Offline";

        $("weatherRows").innerHTML =
            "<tr><td colspan='3'>Weather data unavailable</td></tr>";
    }
}

// =========================================
// DISPLAY WEATHER TABLE
// =========================================

function displayWeather() {
    if (!weatherData) return;

    const hourly = weatherData.hourly;

    let start = hourly.time.findIndex(time => {
        return new Date(time) >= new Date();
    });

    if (start < 0) start = 0;

    let html = "";

    for (
        let i = start;
        i < Math.min(start + 8, hourly.time.length);
        i++
    ) {
        const time = new Date(hourly.time[i])
            .toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            });

        html += `
            <tr>
                <td>${time}</td>
                <td>${hourly.temperature_2m[i]} °C</td>
                <td>${hourly.precipitation_probability[i] ?? 0}%</td>
            </tr>
        `;
    }

    $("weatherRows").innerHTML = html;

    const current = weatherData.current;

    $("chatOutput").dataset.temp =
        current.temperature_2m;

    $("chatOutput").dataset.humidity =
        current.relative_humidity_2m;
}

// =========================================
// AIR QUALITY DATA
// =========================================

async function loadAirQuality() {
    try {
        const url =
            "https://air-quality-api.open-meteo.com/v1/air-quality" +
            "?latitude=" + currentPlace.lat +
            "&longitude=" + currentPlace.lon +
            "&current=us_aqi,european_aqi,pm2_5,pm10,nitrogen_dioxide" +
            "&timezone=auto";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Air quality unavailable.");
        }

        const result = await response.json();

        airData = result.current;

        displayAirQuality();

    } catch (error) {
        $("airValue").textContent = "--";
        $("aqiValue").textContent = "AQI unavailable";
    }
}

function displayAirQuality() {
    if (!airData) return;

    const aqi = Math.round(airData.us_aqi);

    let quality = "Hazardous";

    if (aqi <= 50) quality = "Good";
    else if (aqi <= 100) quality = "Moderate";
    else if (aqi <= 150) quality = "Unhealthy for sensitive groups";
    else if (aqi <= 200) quality = "Unhealthy";
    else if (aqi <= 300) quality = "Very Unhealthy";

    $("airValue").textContent = quality;
    $("aqiValue").textContent = "AQI: " + aqi;
    $("mapAir").textContent = quality;
}

// =========================================
// CITY QUICK SELECT
// =========================================

document.querySelectorAll(".city-tabs button")
.forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".city-tabs button")
        .forEach(item => item.classList.remove("active"));

        button.classList.add("active");

        const city = button.dataset.city;

        if (cities[city]) {
            changeCity(
                city,
                cities[city][0],
                cities[city][1]
            );
        } else {
            showModal(
                "Other Zones",
                "<p>Search for any city worldwide using the search bar.</p>"
            );
        }
    });
});

// =========================================
// CITY ANALYTICS CHART
// =========================================

function initializeChart() {
    const canvas = $("analyticsChart");

    if (!canvas || !window.Chart) return;

    chart = new Chart(canvas, {
        type: "line",

        data: {
            labels: [
                "00h", "04h", "08h",
                "12h", "16h", "20h", "24h"
            ],

            datasets: [
                {
                    label: "Water",
                    data: [65, 74, 72, 84, 88, 91, 98],
                    borderColor: "#19caff",
                    tension: 0.4
                },
                {
                    label: "Power",
                    data: [72, 82, 68, 75, 80, 77, 84],
                    borderColor: "#ffd43b",
                    tension: 0.4
                },
                {
                    label: "Traffic",
                    data: [50, 60, 78, 70, 82, 88, 94],
                    borderColor: "#26e6a4",
                    tension: 0.4
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    labels: {
                        color: "#b9d7ff",
                        boxWidth: 8
                    }
                }
            },

            scales: {
                x: {
                    ticks: { color: "#9bb9e5" },
                    grid: { color: "#18355b" }
                },

                y: {
                    min: 0,
                    max: 100,
                    ticks: {
                        color: "#9bb9e5",
                        callback: value => value + "%"
                    },
                    grid: { color: "#18355b" }
                }
            }
        }
    });
}

// CHANGE ANALYTICS RANGE
$("rangeSelect").addEventListener("change", () => {
    if (!chart) return;

    const weekly = $("rangeSelect").value === "7";

    chart.data.labels = weekly
        ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        : ["00h", "04h", "08h", "12h", "16h", "20h", "24h"];

    chart.update();
});

// =========================================
// SIMULATION OPTIONS
// =========================================

document.querySelectorAll(".sim-option")
.forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".sim-option")
        .forEach(item => item.classList.remove("chosen"));

        button.classList.add("chosen");

        selectedScenario = button.dataset.sim;
    });
});

// =========================================
// RUN SIMULATION
// =========================================

$("startSimulation").addEventListener("click", () => {

    const scenarios = {
        "Heavy Rain":
            "Possible water accumulation in low-lying areas. Review drainage and local rainfall alerts.",

        "Heatwave":
            "Higher cooling demand and heat exposure are possible. Review water access and power capacity.",

        "Earthquake":
            "Preparedness exercise: review evacuation routes, building safety plans and emergency communication.",

        "Cyclone":
            "Preparedness exercise: review shelter locations, transport plans and official weather bulletins."
    };

    $("alertTitle").textContent =
        selectedScenario + " Simulation";

    $("alertCause").textContent =
        "Illustrative simulation scenario";

    $("alertArea").textContent =
        "Citywide monitoring zones";

    $("alertImpact").textContent =
        "Preparedness review";

    $("mapRisk").textContent = "Simulation";

    showModal(
        selectedScenario + " Simulation",
        "<p>" + scenarios[selectedScenario] + "</p>" +
        "<p><b>Note:</b> This is a demonstration simulation, not an official emergency forecast or risk assessment.</p>"
    );
});

// =========================================
// AI ASSISTANT
// =========================================

function assistantReply(question) {

    const q = question.toLowerCase();

    if (
        q.includes("weather") ||
        q.includes("temperature")
    ) {
        if (!weatherData) {
            return "Weather data is still loading.";
        }

        return "Current temperature in " +
            currentCity + " is " +
            weatherData.current.temperature_2m +
            "°C. Humidity is " +
            weatherData.current.relative_humidity_2m +
            "%.";
    }

    if (
        q.includes("air") ||
        q.includes("pollution") ||
        q.includes("aqi")
    ) {
        if (!airData) {
            return "Air quality data is unavailable.";
        }

        return "Air Quality Index in " +
            currentCity + " is " +
            Math.round(airData.us_aqi) +
            ". PM2.5 is " +
            airData.pm2_5 + " µg/m³.";
    }

    if (q.includes("traffic")) {
        return "Traffic flow demonstration status: " +
            $("trafficValue").textContent +
            ". This is not a live traffic sensor feed.";
    }

    if (q.includes("water")) {
        return "Water network demonstration health: " +
            $("waterValue").textContent +
            ". Municipal sensor data is not connected.";
    }

    if (
        q.includes("report") ||
        q.includes("issue") ||
        q.includes("complaint")
    ) {
        openReportForm();
        return "You can submit a sample issue using the report form.";
    }

    if (q.includes("tip")) {
        return "City tip: follow official weather alerts, conserve water and report infrastructure issues to the relevant local authority.";
    }

    return "I can help with weather, air quality, traffic status, water status and city preparedness. Try asking about the weather.";
}

function sendMessage() {
    const input = $("chatInput");
    const question = input.value.trim();

    if (!question) return;

    $("chatOutput").textContent =
        assistantReply(question);

    input.value = "";
}

$("sendChat").addEventListener("click", sendMessage);

$("chatInput").addEventListener("keydown", event => {
    if (event.key === "Enter") {
        sendMessage();
    }
});

document.querySelectorAll(".quick-prompts button")
.forEach(button => {

    button.addEventListener("click", () => {

        $("chatOutput").textContent =
            assistantReply(button.dataset.prompt);
    });
});

// =========================================
// REPORT A PROBLEM
// =========================================

function openReportForm() {

    showModal(
        "Report a Problem",

        `
        <p>Report a sample issue in ${currentCity}.</p>

        <input id="issueType"
            placeholder="Issue type">

        <textarea id="issueDesc"
            rows="3"
            placeholder="Describe the issue"></textarea>

        <button id="submitIssue">
            Submit Demo Report
        </button>
        `
    );

    setTimeout(() => {

        const submit = $("submitIssue");

        if (submit) {
            submit.addEventListener("click", () => {

                const type = $("issueType").value;
                const description = $("issueDesc").value;

                if (!type || !description) {
                    alert("Please complete both fields.");
                    return;
                }

                showModal(
                    "Report Created",
                    "<p>Your demo report has been prepared. It has not been sent to any authority.</p>"
                );
            });
        }

    }, 0);
}

$("reportProblem").addEventListener("click", openReportForm);

// =========================================
// AI ALERT DETAILS
// =========================================

$("alertDetails").addEventListener("click", () => {

    showModal(
        "AI Alert Details",

        `
        <p><b>${$("alertTitle").textContent}</b></p>

        <p>This is a demonstration alert.
        Real risk assessments require validated
        weather, drainage and sensor data.</p>

        <p>Always follow official local emergency warnings.</p>
        `
    );
});

// =========================================
// DOWNLOAD CITY REPORT
// =========================================

$("downloadReport").addEventListener("click", () => {

    const report = {
        project: "CITYNEXUS",
        generated: new Date().toISOString(),

        city: currentCity,

        coordinates: currentPlace,

        weather: weatherData
            ? weatherData.current
            : "Unavailable",

        airQuality: airData
            ? airData
            : "Unavailable",

        infrastructure: {
            water: "98% - Demo value",
            power: "97% - Demo value",
            traffic: "94% - Demo value",
            emergency: "96% - Demo value"
        },

        notice:
            "Infrastructure values are illustrative. Weather and air-quality information comes from Open-Meteo."
    };

    const blob = new Blob(
        [JSON.stringify(report, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
        "CITYNEXUS-" + currentCity + "-Report.json";

    link.click();

    URL.revokeObjectURL(url);
});

// =========================================
// VIEW MAP
// =========================================

$("viewMap").addEventListener("click", () => {

    document.querySelector(".map-panel")
        .scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    if (map) {
        setTimeout(() => map.invalidateSize(), 400);
    }
});

// =========================================
// CONTACT AUTHORITIES
// =========================================

$("contactAuthorities").addEventListener("click", () => {

    showModal(
        "Contact Authorities",

        `
        <p>This prototype does not contain verified
        contact details for every city.</p>

        <p>For urgent assistance, use official
        local government and emergency-service channels.</p>
        `
    );
});

// =========================================
// MAP CONTROLS
// =========================================

$("zoomIn").addEventListener("click", () => {
    if (map) map.zoomIn();
});

$("zoomOut").addEventListener("click", () => {
    if (map) map.zoomOut();
});

$("recenter").addEventListener("click", () => {
    if (map) {
        map.setView(
            [currentPlace.lat, cur
