/* =========================================
   CITY NEXUS — INTERACTIVE CITY ENGINE
   ========================================= */


/* CLOCK */

function updateClock(){

    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString([], {
            hour12:false
        });

}

setInterval(updateClock,1000);
updateClock();


/* CITY SCAN */

function scanCity(){

    const health =
        document.getElementById("health");

    const ready =
        document.getElementById("ready");

    let value = 82;

    health.textContent = value + "%";
    ready.textContent = value + "%";

    const scan = setInterval(()=>{

        value += Math.floor(Math.random()*4)+1;

        if(value >= 97){

            value = 97;

            clearInterval(scan);

        }

        health.textContent =
            value + "%";

        ready.textContent =
            value + "%";

    },180);

    notify("◉ NEXUS SCAN STARTED");

    setTimeout(()=>{
        notify("✓ CITY SCAN COMPLETE");
    },3000);

}


/* ROBOT DEPLOYMENT */

function deployRobot(){

    notify("🤖 SEARCHING AVAILABLE FIELD UNIT...");

    setTimeout(()=>{

        notify("✓ NEXUS-R21 DEPLOYED");

    },1300);

    setTimeout(()=>{

        notify("◈ ROBOT REACHED INCIDENT ZONE");

    },3000);

}


/* INCIDENT MODAL */

function openIncident(){

    document
        .getElementById("modal")
        .classList.add("show");

}


function closeIncident(){

    document
        .getElementById("modal")
        .classList.remove("show");

}


function submitIncident(){

    const title =
        document.getElementById("title").value.trim();

    const location =
        document.getElementById("location").value.trim();


    if(!title || !location){

        notify("⚠ ENTER INCIDENT TITLE & LOCATION");

        return;

    }


    const incidents =
        document.getElementById("incidents");


    let number =
        parseInt(incidents.textContent);


    number++;


    incidents.textContent =
        String(number).padStart(2,"0");


    closeIncident();


    document.getElementById("title").value="";
    document.getElementById("location").value="";
    document.getElementById("description").value="";


    notify("✓ INCIDENT ADDED TO NEXUS GRID");

}


/* NOTIFICATION */

let notifyTimer;

function notify(message){

    let box =
        document.getElementById("notification");

    if(!box){

        box =
            document.createElement("div");

        box.id="notification";

        box.style.position="fixed";
        box.style.bottom="22px";
        box.style.right="22px";
        box.style.zIndex="5000";
        box.style.padding="13px 17px";
        box.style.border="1px solid rgba(67,231,255,.35)";
        box.style.borderRadius="10px";
        box.style.background="rgba(3,13,25,.95)";
        box.style.color="#43e7ff";
        box.style.fontSize="10px";
        box.style.boxShadow="0 0 30px rgba(67,231,255,.15)";
        box.style.transform="translateY(80px)";
        box.style.opacity="0";
        box.style.transition=".35s";

        document.body.appendChild(box);

    }


    box.textContent=message;

    requestAnimationFrame(()=>{

        box.style.transform="translateY(0)";
        box.style.opacity="1";

    });


    clearTimeout(notifyTimer);


    notifyTimer=setTimeout(()=>{

        box.style.transform="translateY(80px)";
        box.style.opacity="0";

    },2800);

}


/* SENSOR STREAM */

setInterval(()=>{

    const sensor =
        document.getElementById("sensor");

    let value =
        parseInt(
            sensor.textContent.replace(",","")
        );


    value += Math.floor(Math.random()*17)-4;


    sensor.textContent =
        value.toLocaleString();


},3500);


/* CITY HEALTH */

setInterval(()=>{

    const health =
        document.getElementById("health");

    const ready =
        document.getElementById("ready");


    const value =
        Math.floor(
            91 + Math.random()*7
        );


    health.textContent =
        value + "%";

    ready.textContent =
        value + "%";


},5000);


/* DISASTER CARD INTERACTION */

document
.querySelectorAll(".disaster")
.forEach(card=>{

    card.addEventListener("click",()=>{

        const title =
            card.querySelector("b").textContent;

        notify(
            "◉ NEXUS INTELLIGENCE: " +
            title
        );

    });

});


/* CITY MARKERS */

document
.querySelectorAll(".marker")
.forEach(marker=>{

    marker.addEventListener("click",()=>{

        const label =
            marker.querySelector("span");

        notify(
            "⚠ " +
            label.textContent +
            " DETECTED"
        );

    });

});


/* CLOSE MODAL WHEN CLICKING OUTSIDE */

document
.getElementById("modal")
.addEventListener("click",function(event){

    if(event.target === this){

        closeIncident();

    }

});


/* ESCAPE KEY */

document.addEventListener("keydown",event=>{

    if(event.key==="Escape"){

        closeIncident();

    }

});


/* INITIAL SYSTEM MESSAGE */

setTimeout(()=>{

    notify(
        "CITY NEXUS // ALL SYSTEMS ONLINE"
    );

},1000);
