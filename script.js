/* =========================================================
   CITYNEXUS
   SMART CITY DIGITAL TWIN
   JAVASCRIPT
   ========================================================= */


/* =========================================================
   LIVE CLOCK
   ========================================================= */

function updateClock() {

    const now = new Date();


    const timeElement =
        document.getElementById("time");


    const dateElement =
        document.getElementById("date");


    if (timeElement) {

        timeElement.textContent =
            now.toLocaleTimeString();

    }


    if (dateElement) {

        dateElement.textContent =
            now.toLocaleDateString(
                undefined,
                {
                    month: "short",
                    day: "2-digit",
                    year: "numeric"
                }
            );

    }

}


updateClock();


setInterval(
    updateClock,
    1000
);



/* =========================================================
   TOAST
   ========================================================= */

function showToast(message) {

    const oldToast =
        document.querySelector(
            ".city-toast"
        );


    if (oldToast) {

        oldToast.remove();

    }


    const toast =
        document.createElement("div");


    toast.className =
        "city-toast";


    toast.textContent =
        message;


    toast.style.position =
        "fixed";


    toast.style.right =
        "20px";


    toast.style.bottom =
        "20px";


    toast.style.padding =
        "13px 18px";


    toast.style.background =
        "#071a2d";


    toast.style.color =
        "#eaffff";


    toast.style.border =
        "1px solid #19d8ff";


    toast.style.borderRadius =
        "12px";


    toast.style.zIndex =
        "9999";


    toast.style.fontSize =
        "12px";


    toast.style.boxShadow =
        "0 0 30px rgba(25,216,255,.2)";


    document.body.appendChild(
        toast
    );


    setTimeout(
        function () {

            toast.remove();

        },
        2200
    );

}



/* =========================================================
   MODAL
   ========================================================= */

function openModal(
    title,
    content
) {

    document.getElementById(
        "modalTitle"
    ).textContent = title;


    document.getElementById(
        "modalBody"
    ).innerHTML = content;


    document.getElementById(
        "modal"
    ).classList.add("show");

}



function closeModal() {

    document.getElementById(
        "modal"
    ).classList.remove("show");

}



/* =========================================================
   AI EXPLANATION
   ========================================================= */

function showAIExplanation() {

    openModal(

        "CITYNEXUS AI — Zone 4 Analysis",

        `
        <div class="log">

            <strong>
                SYNTHETIC AI ANALYSIS
            </strong>

            <br><br>

            [01]
            Heavy rainfall detected

            <br><br>

            [02]
            Drainage D14 pressure:
            +31%

            <br><br>

            [03]
            Drainage D18 pressure:
            +27%

            <br><br>

            [04]
            Low-elevation area overlap:
            DETECTED

            <br><br>

            [05]
            Traffic disruption probability:
            +22%

            <br><br>

            [06]
            Composite flood risk:
            87%

            <br><br>

            <span class="green">
                RECOMMENDED RESPONSE
            </span>

            <br><br>

            ✓ Open drainage gates

            <br>

            ✓ Redirect traffic

            <br>

            ✓ Alert emergency units

            <br><br>

            This is a synthetic demonstration
            and not a real-world prediction.

        </div>
        `

    );

}



/* =========================================================
   SIMULATION
   ========================================================= */

function runSimulation(
    scenario,
    cause,
    result
) {

    const status =
        document.getElementById(
            "status"
        );


    status.innerHTML =

        `
        <b style="color:#19d8ff">
            SIMULATING: ${scenario}
        </b>

        <br><br>

        ${cause}

        <br>

        →

        ${result}
        `;


    showToast(
        scenario +
        " simulation completed"
    );

}



/* =========================================================
   SIMULATION MENU
   ========================================================= */

function openSimulation() {

    openModal(

        "Scenario Simulator",

        `
        <p>
            CITYNEXUS can simulate synthetic
            city responses to different
            emergency scenarios.
        </p>

        <br>

        <div class="log">

            🌧️ HEAVY RAIN

            <br><br>

            🌡️ HEATWAVE

            <br><br>

            〰️ EARTHQUAKE

            <br><br>

            🔐 CYBER ATTACK

            <br><br>

            Select a scenario from the
            dashboard to begin.

        </div>
        `

    );

}



/* =========================================================
   AI ASSISTANT
   ========================================================= */

function openAI() {

    openModal(

        "CITYNEXUS AI Assistant",

        `
        <p>
            Synthetic AI monitoring is currently
            analyzing the city state.
        </p>

        <br>

        <div class="log">

            AI SYSTEM STATUS

            <br><br>

            Drainage pressure:
            <strong>ELEVATED</strong>

            <br><br>

            Flood risk:
            <strong>HIGH</strong>

            <br><br>

            Traffic risk:
            MODERATE

            <br><br>

            Emergency readiness:
            96%

            <br><br>

            Priority:

            <br><br>

            1. Drainage control

            <br>

            2. Traffic redirection

            <br>

            3. Emergency coordination

        </div>
        `

    );

}



/* =========================================================
   ANALYTICS
   ========================================================= */

function openAnalytics() {

    openModal(

        "CITY Analytics",

        `
        <div class="log">

            WATER NETWORK
            ............ 98%

            <br><br>

            POWER GRID
            ............ 97%

            <br><br>

            TRAFFIC FLOW
            .......... 94%

            <br><br>

            AIR QUALITY
            ........... GOOD

            <br><br>

            EMERGENCY READY
            ....... 96%

            <br><br>

            GREEN IMPACT
            ........ +22%

        </div>
        `

    );

}



/* =========================================================
   REPORT
   ========================================================= */

function openReport() {

    openModal(

        "Synthetic City Report",

        `
        <div class="log">

            <strong>
                CITYNEXUS
            </strong>

            <br>

            DIGITAL TWIN REPORT

            <br><br>

            SYSTEM STATUS:
            OPERATIONAL

            <br><br>

            PRIORITY:
            ZONE 4 FLOOD RISK

            <br><br>

            RISK SCORE:
            87%

            <br><br>

            RECOMMENDED ACTIONS:

            <br><br>

            ✓ Drainage management

            <br>

            ✓ Traffic redirection

            <br>

            ✓ Emergency coordination

            <br><br>

            DATA TYPE:
            SYNTHETIC DEMONSTRATION DATA

        </div>
        `

    );

}



/* =========================================================
   SEARCH
   ========================================================= */

const search =
    document.getElementById(
        "search"
    );


if (search) {

    search.addEventListener(
        "keydown",
        function(event) {

            if (
                event.key === "Enter"
            ) {

                const value =
                    search.value.trim();


                if (
                    value === ""
                ) {

                    showToast(
                        "Type something to search"
                    );

                    return;

                }


                showToast(
                    "Searching: " +
                    value
                );

            }

        }
    );

}



/* =========================================================
   ANALYTICS GRAPH
   ========================================================= */

const canvas =
    document.getElementById(
        "chart"
    );


if (canvas) {

    const ctx =
        canvas.getContext("2d");


    function drawChart() {

        const rect =
            canvas.getBoundingClientRect();


        const ratio =
            window.devicePixelRatio || 1;


        canvas.width =
            rect.width * ratio;


        canvas.height =
            150 * ratio;


        ctx.setTransform(
            ratio,
            0,
            0,
            ratio,
            0,
            0
        );


        const width =
            rect.width;


        const height =
            150;


        ctx.clearRect(
            0,
            0,
            width,
            height
        );


        /* GRID */

        ctx.strokeStyle =
            "#16304a";


        ctx.lineWidth =
            1;


        for (
            let y = 20;
            y < height;
            y += 30
        ) {

            ctx.beginPath();


            ctx.moveTo(
                0,
                y
            );


            ctx.lineTo(
                width,
                y
            );


            ctx.stroke();

        }



        /* DATA */

        const datasets = [

            [
                35,
                52,
                43,
                70,
                62,
                82,
                74,
                90,
                77
            ],

            [
                70,
                58,
                64,
                48,
                53,
                45,
                39,
                55,
                49
            ],

            [
                43,
                47,
                55,
                42,
                59,
                51,
                68,
                61,
                72
            ]

        ];


        const colors = [

            "#19d8ff",

            "#a85cff",

            "#42f5a7"

        ];



        datasets.forEach(
            function(
                values,
                index
            ) {

                ctx.strokeStyle =
                    colors[index];


                ctx.lineWidth =
                    2;


                ctx.beginPath();


                values.forEach(
                    function(
                        value,
                        i
                    ) {

                        const x =
                            5 +
                            i *
                            (
                                width - 10
                            ) /
                            (
                                values.length - 1
                            );


                        const y =
                            height -
                            15 -
                            value *
                            (
                                height - 30
                            ) /
                            100;


                        if (
                            i === 0
                        ) {

                            ctx.moveTo(
                                x,
                                y
                            );

                        }

                        else {

                            ctx.lineTo(
                                x,
                                y
                            );

                        }

                    }
                );


                ctx.stroke();

            }
        );

    }


    drawChart();


    window.addEventListener(
        "resize",
        drawChart
    );

}



/* =========================================================
   CLOSE MODAL BY CLICKING OUTSIDE
   ========================================================= */

const modal =
    document.getElementById(
        "modal"
    );


if (modal) {

    modal.addEventListener(
        "click",
        function(event) {

            if (
                event.target === modal
            ) {

                closeModal();

            }

        }
    );

}
