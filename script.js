/* =========================================
   CITY NEXUS
   Urban Intelligence Simulation Engine
   ========================================= */


/* ---------- CLOCK ---------- */

function updateClock() {

    const clock = document.getElementById("clock");

    const now = new Date();

    const time = now.toLocaleTimeString([], {
        hour12: false
    });

    clock.textContent = time;
}

setInterval(updateClock, 1000);

updateClock();


/* ---------- TOAST ---------- */

let toastTimer;

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);
}


/* ---------- MODAL ---------- */

function openModal(id) {

    document.getElementById(id).classList.add("active");

}


function closeModal(id) {

    document.getElementById(id).classList.remove("active");

}


/* ---------- INCIDENT REGISTRATION ---------- */

function registerIncident() {

    const title =
        document.getElementById("incidentTitle").value.trim();

    const location =
        document.getElementById("incidentLocation").value.trim();

    const description =
        document.getElementById("incidentDescription").value.trim();


    if (!title || !location) {

        showToast("⚠ INCIDENT TITLE AND LOCATION REQUIRED");

        return;
    }


    const feed =
        document.getElementById("alertFeed");


    const incident = document.createElement("div");

    incident.className = "alert";


    incident.innerHTML = `

        <div class="alert-light red"></div>

        <div>

            <h4>${escapeHTML(title)}</h4>

            <p>
                ${escapeHTML(location)}
                · ${escapeHTML(description || "New city incident registered")}
            </p>

        </div>

        <div class="alert-time">
            NOW
        </div>

    `;


    feed.prepend(incident);


    /* Increase incident counter */

    const counter =
        document.getElementById("incidentCount");


    let count =
        parseInt(counter.textContent);


    count++;


    counter.textContent =
        String(count).padStart(2, "0");


    /* Close modal */

    closeModal("incidentModal");


    /* Clear inputs */

    document.getElementById("incidentTitle").value = "";

    document.getElementById("incidentLocation").value = "";

    document.getElementById("incidentDescription").value = "";


    showToast("✓ INCIDENT REGISTERED INTO CITY NEXUS");

}


/* ---------- SAFE HTML ---------- */

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


/* ---------- FIELD UNIT DISPATCH ---------- */

function dispatchUnit() {

    showToast("◈ NEXUS FIELD UNIT DISPATCH REQUEST SENT");


    setTimeout(() => {

        showToast("✓ FIELD UNIT R-21 ACKNOWLEDGED");

    }, 1800);


    setTimeout(() => {

        showToast("⌁ UNIT R-21 EN ROUTE TO INCIDENT");

    }, 3600);

}


/* ---------- CITY SCAN ---------- */

function runCityScan() {

    showToast("⌁ STARTING FULL CITY SENSOR SCAN");


    const bars = [
        "networkBar",
        "coverageBar",
        "infraBar",
        "responseBar"
    ];


    bars.forEach(id => {

        const bar =
            document.getElementById(id);

        bar.style.width = "20%";


        setTimeout(() => {

            const value =
                Math.floor(85 + Math.random() * 14);


            bar.style.width =
                value + "%";

        }, 900);

    });


    setTimeout(() => {

        showToast("✓ CITY SCAN COMPLETE — NO CRITICAL FAILURE");

    }, 2200);

}


/* ---------- LIVE TELEMETRY ---------- */

function randomValue(min, max) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;

}


function updateTelemetry() {


    const network =
        randomValue(95, 99);

    const coverage =
        randomValue(88, 96);

    const infrastructure =
        randomValue(82, 93);

    const response =
        randomValue(90, 97);


    document.getElementById("networkValue")
        .textContent = network + "%";


    document.getElementById("coverageValue")
        .textContent = coverage + "%";


    document.getElementById("infraValue")
        .textContent = infrastructure + "%";


    document.getElementById("responseValue")
        .textContent = response + "%";


    document.getElementById("networkBar")
        .style.width = network + "%";


    document.getElementById("coverageBar")
        .style.width = coverage + "%";


    document.getElementById("infraBar")
        .style.width = infrastructure + "%";


    document.getElementById("responseBar")
        .style.width = response + "%";


    /* City health */

    const health =
        Math.floor(
            (network +
            coverage +
            infrastructure +
            response) / 4
        );


    document.getElementById("cityHealth")
        .textContent = health + "%";

}


setInterval(updateTelemetry, 4500);


/* ---------- SENSOR COUNT ---------- */

function updateSensorCount() {

    const sensorElement =
        document.getElementById("sensorCount");


    let sensors =
        parseInt(
            sensorElement.textContent.replace(",", "")
        );


    sensors += randomValue(-5, 12);


    sensorElement.textContent =
        sensors.toLocaleString();

}


setInterval(updateSensorCount, 5000);


/* ---------- RESPONSE TIME ---------- */

function updateResponseTime() {

    const element =
        document.getElementById("responseTime");


    const minutes =
        randomValue(3, 5);


    const seconds =
        randomValue(0, 59);


    element.textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

}


setInterval(updateResponseTime, 7000);


/* ---------- NAVIGATION ---------- */

const navItems =
    document.querySelectorAll(".nav-item");


navItems.forEach(item => {

    item.addEventListener("click", () => {

        navItems.forEach(nav => {

            nav.classList.remove("active");

        });


        item.classList.add("active");


        showToast(
            "CITY NEXUS MODULE: " +
            item.textContent.trim()
        );

    });

});


/* ---------- MAP NODE INTERACTION ---------- */

const nodes =
    document.querySelectorAll(".map-node");


nodes.forEach(node => {

    node.addEventListener("click", () => {

        const title =
            node.getAttribute("title") ||
            "City sensor node";


        showToast("◉ NODE: " + title);

    });

});


/* ---------- AUTOMATIC INCIDENT FEED ---------- */

const automaticAlerts = [

    {
        title: "Smart lighting anomaly",
        text: "Sector 03 reports abnormal energy consumption.",
        type: "yellow"
    },

    {
        title: "Road surface sensor activated",
        text: "Infrastructure monitoring node detected vibration.",
        type: "red"
    },

    {
        title: "Water network telemetry updated",
        text: "Flow analysis completed successfully.",
        type: ""
    },

    {
        title: "Air quality monitoring synchronized",
        text: "Environmental sensor network operating normally.",
        type: ""
    }

];


function addAutomaticAlert() {

    const feed =
        document.getElementById("alertFeed");


    const data =
        automaticAlerts[
            Math.floor(
                Math.random() *
                automaticAlerts.length
            )
        ];


    const alert =
        document.createElement("div");


    alert.className = "alert";


    alert.innerHTML = `

        <div class="alert-light ${data.type}"></div>

        <div>

            <h4>${data.title}</h4>

            <p>${data.text}</p>

        </div>

        <div class="alert-time">
            NOW
        </div>

    `;


    feed.prepend(alert);


    /* Keep feed manageable */

    while (feed.children.length > 7) {

        feed.removeChild(
            feed.lastElementChild
        );

    }

}


setInterval(addAutomaticAlert, 12000);


/* ---------- KEYBOARD ESCAPE ---------- */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        document
            .querySelectorAll(".modal.active")
            .forEach(modal => {

                modal.classList.remove("active");

            });

    }

});


/* ---------- INITIAL SYSTEM MESSAGE ---------- */

setTimeout(() => {

    showToast("CITY NEXUS // SYSTEM READY");

}, 1000);


/* ---------- RANDOM UNIT STATUS ---------- */

setInterval(() => {

    const states = [
        "ACTIVE",
        "PATROLLING",
        "ONLINE",
        "RETURNING"
    ];


    const units =
        document.querySelectorAll(".unit-state");


    if (!units.length) return;


    const randomUnit =
        units[
            Math.floor(
                Math.random() * units.length
            )
        ];


    randomUnit.textContent =
        states[
            Math.floor(
                Math.random() * states.length
            )
        ];

}, 8000);
