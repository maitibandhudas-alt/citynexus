/* =========================================================
   CITYNEXUS — MAIN JAVASCRIPT
   3D CITY + SIMULATION + ANALYTICS + UI
========================================================= */


/* =========================================================
   BASIC UI
========================================================= */

const sidebar = document.getElementById("sidebar");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");

function toggleSidebar() {
  sidebar.classList.toggle("open");
}


function setActive(button) {

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  if (window.innerWidth < 850) {
    sidebar.classList.remove("open");
  }
}


function showToast(message) {

  const old = document.querySelector(".toast");

  if (old) {
    old.remove();
  }

  const toast = document.createElement("div");

  toast.className = "toast";
  toast.textContent = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2400);
}


function openModal(title, content) {

  modalTitle.textContent = title;
  modalContent.innerHTML = content;

  modal.classList.add("show");
}


function closeModal() {

  modal.classList.remove("show");
}


modal.addEventListener("click", function(event) {

  if (event.target === modal) {
    closeModal();
  }

});


/* =========================================================
   CLOCK
========================================================= */

function updateClock() {

  const now = new Date();

  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  const element = document.getElementById("clock");

  if (element) {
    element.textContent = time;
  }
}


setInterval(updateClock, 1000);

updateClock();


/* =========================================================
   SEARCH
========================================================= */

function searchCity(value) {

  if (!value.trim()) {
    return;
  }

  showToast(
    `Scanning synthetic city network for "${value}"...`
  );
}


/* =========================================================
   MODALS
========================================================= */

function openAbout() {

  openModal(
    "CITYNEXUS DIGITAL TWIN",
    `
      <div class="terminal">

        <span class="cyan">
        > INITIALIZING CITYNEXUS CORE...
        </span><br>

        > Loading water infrastructure........ <span class="success">OK</span><br>
        > Loading power network............... <span class="success">OK</span><br>
        > Loading mobility network............ <span class="success">OK</span><br>
        > Loading environmental layer......... <span class="success">OK</span><br>
        > Loading emergency layer............. <span class="success">OK</span><br>
        > Connecting synthetic city nodes..... <span class="success">48 NODES</span><br><br>

        <span class="cyan">
        CITYNEXUS CORE ONLINE
        </span><br><br>

        The system demonstrates how multiple urban
        systems could be represented inside a digital
        twin and tested through synthetic scenarios.

      </div>
    `
  );
}


function openAnalytics() {

  openModal(
    "Urban Analytics",
    `
      <div class="terminal">

        <span class="cyan">
        24-HOUR SYSTEM ANALYSIS
        </span><br><br>

        WATER NETWORK ........ 98%<br>
        POWER GRID ........... 97%<br>
        TRAFFIC FLOW ......... 94%<br>
        AIR QUALITY .......... AQI 42<br>
        EMERGENCY READY ...... 96%<br><br>

        <span class="success">
        Overall synthetic city health: 96.2%
        </span>

      </div>
    `
  );
}


function openAssistant() {

  openModal(
    "CITYNEXUS AI Assistant",
    `
      <div class="terminal">

        <span class="cyan">
        AI REASONING ENGINE
        </span><br><br>

        Current highest-priority anomaly:<br>

        <span style="color:#ff6b83">
        ZONE 04 — FLOOD RISK
        </span><br><br>

        Supporting signals:<br>

        • Drainage pressure +31%<br>
        • Secondary node pressure +27%<br>
        • Heavy rainfall scenario active<br>
        • Low-elevation overlap detected<br><br>

        Recommended response:<br>

        <span class="success">
        Coordinate drainage + traffic + emergency response.
        </span>

      </div>
    `
  );
}


function openReport() {

  openModal(
    "Synthetic City Report",
    `
      <div class="terminal">

        <span class="cyan">
        CITYNEXUS / SYSTEM REPORT
        </span><br><br>

        STATUS: OPERATIONAL<br>
        ACTIVE NODES: 48<br>
        SYSTEM HEALTH: 96%<br>
        PRIORITY ALERT: ZONE 04<br>
        RISK SCORE: 87%<br><br>

        PRIMARY RECOMMENDATION:<br>

        <span class="success">
        Open drainage gates → Redirect traffic
        → Alert emergency units
        </span>

      </div>
    `
  );
}


function openSimulation() {

  openModal(
    "Scenario Simulation Center",
    `
      <div class="terminal">

        <span class="cyan">
        DIGITAL TWIN SIMULATION ENGINE
        </span><br><br>

        Choose a scenario from the dashboard.<br><br>

        Available scenarios:<br>

        🌧 Heavy Rain<br>
        🌡 Heatwave<br>
        〰 Earthquake<br>
        ⌘ Cyber Attack<br><br>

        The simulation changes the synthetic
        city state and generates a response summary.

      </div>
    `
  );
}


/* =========================================================
   AI RISK EXPLANATION
========================================================= */

function explainRisk() {

  openModal(
    "AI Reasoning — Zone 04",
    `
      <div class="terminal">

        <span class="cyan">
        [CITYNEXUS REASONING TRACE]
        </span><br><br>

        [01] Rainfall scenario detected<br>
        [02] Drainage D14 pressure: +31%<br>
        [03] Drainage D18 pressure: +27%<br>
        [04] Low elevation overlap detected<br>
        [05] Traffic disruption probability: +22%<br>
        [06] Emergency demand probability: +18%<br><br>

        [MODEL] Composite risk score:<br>

        <span style="color:#ff667f;font-size:18px">
        0.87 / HIGH
        </span><br><br>

        [ACTION 01] Open drainage gates<br>
        [ACTION 02] Redirect Zone 04 traffic<br>
        [ACTION 03] Alert nearby emergency units<br>
        [ACTION 04] Monitor downstream nodes<br><br>

        <span class="success">
        Explanation generated successfully.
        </span><br><br>

        Note: This is synthetic demonstration data,
        not a real-world prediction.

      </div>
    `
  );
}


/* =========================================================
   SCENARIO ENGINE
========================================================= */

function runScenario(scenario) {

  const status = document.getElementById("simulationStatus");
  const floodLabel = document.getElementById("cityFloodLabel");

  status.innerHTML = `
    <strong>SIMULATING ${scenario.toUpperCase()}...</strong><br>
    Recalculating infrastructure relationships...
  `;

  showToast(`${scenario} simulation started`);

  setTimeout(() => {

    let result = "";
    let label = "";

    if (scenario === "Heavy Rain") {

      result =
        "Drainage pressure increased · Flood probability 87%";

      label = "⚠ FLOOD RISK · HIGH";

    }

    else if (scenario === "Heatwave") {

      result =
        "Power demand increased · Grid stress 72%";

      label = "🌡 HEAT STRESS · HIGH";

    }

    else if (scenario === "Earthquake") {

      result =
        "Road nodes disrupted · Emergency demand HIGH";

      label = "〰 STRUCTURAL RISK · HIGH";

    }

    else if (scenario === "Cyber Attack") {

      result =
        "Control nodes isolated · Network risk HIGH";

      label = "⌘ NETWORK RISK · HIGH";

    }

    status.innerHTML = `
      <strong>${scenario.toUpperCase()} COMPLETE</strong><br>
      ${result}
    `;

    floodLabel.textContent = label;

    animateCityAlert();

    showToast(`${scenario} simulation completed`);

  }, 1200);
}


function startSimulation() {

  runScenario("Heavy Rain");

  document
    .querySelector(".city-card")
    .scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
}


function animateCityAlert() {

  const label = document.getElementById("cityFloodLabel");

  label.animate(
    [
      {
        transform: "scale(1)",
        boxShadow: "0 0 0 rgba(255,79,112,0)"
      },
      {
        transform: "scale(1.12)",
        boxShadow: "0 0 35px rgba(255,79,112,.45)"
      },
      {
        transform: "scale(1)",
        boxShadow: "0 0 0 rgba(255,79,112,0)"
      }
    ],
    {
      duration: 900,
      iterations: 2
    }
  );
}


/* =========================================================
   THREE.JS 3D CITY
========================================================= */

let scene;
let camera;
let renderer;
let cityGroup;
let cityRotation = 0;

let cameraDistance = 25;


/* INITIALIZE */

function init3DCity() {

  const container =
    document.getElementById("city3d");

  if (!container) {
    return;
  }

  scene = new THREE.Scene();

  scene.fog = new THREE.FogExp2(
    0x020812,
    0.035
  );


  /* CAMERA */

  camera = new THREE.PerspectiveCamera(
    42,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
  );

  camera.position.set(
    15,
    15,
    cameraDistance
  );

  camera.lookAt(0, 0, 0);


  /* RENDERER */

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
  });

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );

  renderer.setSize(
    container.clientWidth,
    container.clientHeight
  );

  renderer.outputEncoding = THREE.sRGBEncoding;

  container.appendChild(renderer.domElement);


  /* LIGHTS */

  const ambient =
    new THREE.AmbientLight(
      0x527da5,
      1.4
    );

  scene.add(ambient);


  const cyanLight =
    new THREE.PointLight(
      0x16d9ff,
      7,
      55
    );

  cyanLight.position.set(
    -8,
    10,
    8
  );

  scene.add(cyanLight);


  const purpleLight =
    new THREE.PointLight(
      0x914dff,
      6,
      50
    );

  purpleLight.position.set(
    10,
    8,
    -5
  );

  scene.add(purpleLight);


  /* CITY GROUP */

  cityGroup = new THREE.Group();

  scene.add(cityGroup);


  createGround();
  createBuildings();
  createRoads();
  createWater();
  createEnergyNodes();
  createParticles();


  /* EVENTS */

  window.addEventListener(
    "resize",
    resize3DCity
  );


  container.addEventListener(
    "pointermove",
    handleCityPointer
  );


  animate3DCity();
}


/* =========================================================
   GROUND
========================================================= */

function createGround() {

  const geometry =
    new THREE.PlaneGeometry(
      38,
      38,
      38,
      38
    );

  const material =
    new THREE.MeshBasicMaterial({
      color: 0x061522,
      wireframe: true,
      transparent: true,
      opacity: .35
    });

  const ground =
    new THREE.Mesh(
      geometry,
      material
    );

  ground.rotation.x =
    -Math.PI / 2;

  cityGroup.add(ground);


  /* INNER PLATFORM */

  const platformGeometry =
    new THREE.CircleGeometry(
      17,
      64
    );

  const platformMaterial =
    new THREE.MeshBasicMaterial({
      color: 0x061d30,
      transparent: true,
      opacity: .8
    });

  const platform =
    new THREE.Mesh(
      platformGeometry,
      platformMaterial
    );

  platform.rotation.x =
    -Math.PI / 2;

  platform.position.y =
    -.08;

  cityGroup.add(platform);
}


/* =========================================================
   BUILDINGS
========================================================= */

function createBuildings() {

  const buildingColors = [
    0x087da5,
    0x0b517c,
    0x145a87,
    0x1d3d75,
    0x274d92,
    0x0d678a
  ];


  for (let i = 0; i < 72; i++) {

    const width =
      .45 + Math.random() * .75;

    const depth =
      .45 + Math.random() * .75;

    const height =
      .7 + Math.random() * 4.5;


    const geometry =
      new THREE.BoxGeometry(
        width,
        height,
        depth
      );


    const color =
      buildingColors[
        Math.floor(
          Math.random() *
          buildingColors.length
        )
      ];


    const material =
      new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: .08,
        metalness: .45,
        roughness: .58
      });


    const building =
      new THREE.Mesh(
        geometry,
        material
      );


    const angle =
      Math.random() *
      Math.PI *
      2;

    const radius =
      2.5 +
      Math.random() * 14;


    building.position.x =
      Math.cos(angle) * radius;

    building.position.z =
      Math.sin(angle) * radius;

    building.position.y =
      height / 2;


    building.rotation.y =
      Math.random() * .3;


    cityGroup.add(building);


    /* WINDOWS */

    createWindows(
      building,
      width,
      height,
      depth
    );
  }


  /* CENTRAL TOWER */

  createCentralTower();
}


/* =========================================================
   WINDOWS
========================================================= */

function createWindows(
  building,
  width,
  height,
  depth
) {

  const rows =
    Math.max(
      2,
      Math.floor(height * 1.8)
    );

  const columns = 3;


  for (let r = 0; r < rows; r++) {

    for (let c = 0; c < columns; c++) {

      const windowGeometry =
        new THREE.PlaneGeometry(
          .09,
          .14
        );

      const windowMaterial =
        new THREE.MeshBasicMaterial({
          color:
            Math.random() > .25
              ? 0x20d9ff
              : 0x6a4cff
        });


      const window =
        new THREE.Mesh(
          windowGeometry,
          windowMaterial
        );


      window.position.set(
        -width / 2 +
          (c + 1) *
          width /
          (columns + 1),

        -height / 2 +
          (r + 1) *
          height /
          (rows + 1),

        depth / 2 + .006
      );


      building.add(window);
    }
  }
}


/* =========================================================
   CENTRAL TOWER
========================================================= */

function createCentralTower() {

  const towerGeometry =
    new THREE.CylinderGeometry(
      1.2,
      2.2,
      8,
      6
    );

  const towerMaterial =
    new THREE.MeshStandardMaterial({
      color: 0x087ca5,
      emissive: 0x057da0,
      emissiveIntensity: .45,
      metalness: .75,
      roughness: .25
    });


  const tower =
    new THREE.Mesh(
      towerGeometry,
      towerMaterial
    );


  tower.position.y =
    4;

  cityGroup.add(tower);


  /* TOWER CORE */

  const coreGeometry =
    new THREE.CylinderGeometry(
      .35,
      .35,
      10,
      16
    );

  const coreMaterial =
    new THREE.MeshBasicMaterial({
      color: 0x35e7ff
    });


  const core =
    new THREE.Mesh(
      coreGeometry,
      coreMaterial
    );


  core.position.y =
    4.9;

  cityGroup.add(core);


  /* RINGS */

  for (let i = 0; i < 3; i++) {

    const ringGeometry =
      new THREE.TorusGeometry(
        1.5 + i * .35,
        .025,
        8,
        64
      );

    const ringMaterial =
      new THREE.MeshBasicMaterial({
        color:
          i % 2 === 0
            ? 0x20d9ff
            : 0xa65cff
      });


    const ring =
      new THREE.Mesh(
        ringGeometry,
        ringMaterial
      );


    ring.rotation.x =
      Math.PI / 2;

    ring.position.y =
      2.4 + i * 1.4;

    cityGroup.add(ring);
  }
}


/* =========================================================
   ROADS
========================================================= */

function createRoads() {

  const roadMaterial =
    new THREE.MeshBasicMaterial({
      color: 0x08263b,
      transparent: true,
      opacity: .95
    });


  for (let i = 0; i < 8; i++) {

    const roadGeometry =
      new THREE.BoxGeometry(
        32,
        .05,
        .28
      );

    const road =
      new THREE.Mesh(
        roadGeometry,
        roadMaterial
      );


    road.position.y =
      .04;

    road.rotation.y =
      i * Math.PI / 4;

    cityGroup.add(road);


    /* ROAD LIGHT */

    const lightGeometry =
      new THREE.BoxGeometry(
        31,
        .025,
        .025
      );

    const lightMaterial =
      new THREE.MeshBasicMaterial({
        color:
          i % 2 === 0
            ? 0x20d9ff
            : 0xa65cff
      });


    const light =
      new THREE.Mesh(
        lightGeometry,
        lightMaterial
      );


    light.position.y =
      .075;

    light.rotation.y =
      i * Math.PI / 4;

    cityGroup.add(light);
  }
}


/* =========================================================
   WATER
========================================================= */

function createWater() {

  const waterGeometry =
    new THREE.CircleGeometry(
      6,
      64
    );

  const waterMaterial =
    new THREE.MeshBasicMaterial({
      color: 0x087fa8,
      transparent: true,
      opacity: .42
    });


  const water =
    new THREE.Mesh(
      waterGeometry,
      waterMaterial
    );


  water.rotation.x =
    -Math.PI / 2;

  water.position.set(
    -7,
    .06,
    5
  );


  cityGroup.add(water);


  /* WATER RINGS */

  for (let i = 0; i < 4; i++) {

    const ringGeometry =
      new THREE.RingGeometry(
        1.2 + i * .7,
        1.22 + i * .7,
        64
      );

    const ringMaterial =
      new THREE.MeshBasicMaterial({
        color: 0x20d9ff,
        transparent: true,
        opacity: .18
      });


    const ring =
      new THREE.Mesh(
        ringGeometry,
        ringMaterial
      );


    ring.rotation.x =
      -Math.PI / 2;

    ring.position.set(
      -7,
      .08,
      5
    );


    cityGroup.add(ring);
  }
}


/* =========================================================
   ENERGY NODES
========================================================= */

function createEnergyNodes() {

  const positions = [
    [-9, .25, -5],
    [8, .25, -7],
    [7, .25, 6],
    [-5, .25, 9]
  ];


  positions.forEach(
    ([x, y, z], index) => {

      const geometry =
        new THREE.SphereGeometry(
          .14,
          16,
          16
        );


      const material =
        new THREE.MeshBasicMaterial({
          color:
            index % 2 === 0
              ? 0x20d9ff
              : 0x42f5a7
        });


      const node =
        new THREE.Mesh(
          geometry,
          material
        );


      node.position.set(
        x,
        y,
        z
      );


      cityGroup.add(node);


      /* VERTICAL BEAM */

      const beamGeometry =
        new THREE.CylinderGeometry(
          .015,
          .015,
          1.8,
          8
        );

      const beamMaterial =
        new THREE.MeshBasicMaterial({
          color:
            index % 2 === 0
              ? 0x20d9ff
              : 0x42f5a7,
          transparent: true,
          opacity: .45
        });


      const beam =
        new THREE.Mesh(
          beamGeometry,
          beamMaterial
        );


      beam.position.set(
        x,
        1,
        z
      );


      cityGroup.add(beam);
    }
  );
}


/* =========================================================
   PARTICLES
========================================================= */

function createParticles() {

  const count = 600;

  const positions =
    new Float32Array(
      count * 3
    );


  for (let i = 0; i < count; i++) {

    positions[i * 3] =
      (Math.random() - .5) * 40;

    positions[i * 3 + 1] =
      Math.random() * 13;

    positions[i * 3 + 2] =
      (Math.random() - .5) * 40;
  }


  const geometry =
    new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      positions,
      3
    )
  );


  const material =
    new THREE.PointsMaterial({
      color: 0x28cfff,
      size: .035,
      transparent: true,
      opacity: .55
    });


  const particles =
    new THREE.Points(
      geometry,
      material
    );


  scene.add(particles);
}


/* =========================================================
   CAMERA
========================================================= */

function changeCamera(action) {

  if (action === "zoomIn") {

    cameraDistance -= 2;

  }

  if (action === "zoomOut") {

    cameraDistance += 2;

  }


  cameraDistance =
    Math.max(
      15,
      Math.min(
        35,
        cameraDistance
      )
    );
}


function resetCamera() {

  cameraDistance = 25;

  camera.position.set(
    15,
    15,
    cameraDistance
  );

  camera.lookAt(
    0,
    0,
    0
  );
}


/* =========================================================
   MOUSE INTERACTION
========================================================= */

let targetRotationX = 0;
let targetRotationY = 0;


function handleCityPointer(event) {

  const rect =
    event.currentTarget.getBoundingClientRect();


  const x =
    (event.clientX - rect.left) /
    rect.width;

  const y =
    (event.clientY - rect.top) /
    rect.height;


  targetRotationY =
    (x - .5) * .35;

  targetRotationX =
    (y - .5) * .18;
}


/* =========================================================
   3D ANIMATION
========================================================= */

function animate3DCity() {

  requestAnimationFrame(
    animate3DCity
  );


  if (!cityGroup) {
    return;
  }


  cityRotation += .0007;


  cityGroup.rotation.y =
    cityRotation +
    targetRotationY;


  cityGroup.rotation.x =
    targetRotationX;


  camera.position.z +=
    (cameraDistance -
      camera.position.z) *
    .04;


  camera.lookAt(
    0,
    1.5,
    0
  );


  renderer.render(
    scene,
    camera
  );
}


/* =========================================================
   RESIZE
========================================================= */

function resize3DCity() {

  const container =
    document.getElementById(
      "city3d"
    );


  if (!container || !camera || !renderer) {
    return;
  }


  camera.aspect =
    container.clientWidth /
    container.clientHeight;


  camera.updateProjectionMatrix();


  renderer.setSize(
    container.clientWidth,
    container.clientHeight
  );
}


/* =========================================================
   ANALYTICS CHART
========================================================= */

function createAnalyticsChart() {

  const canvas =
    document.getElementById(
      "analyticsChart"
    );

  const ctx =
    canvas.getContext("2d");


  function draw() {

    const width =
      canvas.clientWidth;

    const height =
      canvas.clientHeight;

    const ratio =
      window.devicePixelRatio || 1;


    canvas.width =
      width * ratio;

    canvas.height =
      height * ratio;


    ctx.setTransform(
      ratio,
      0,
      0,
      ratio,
      0,
      0
    );


    ctx.clearRect(
      0,
      0,
      width,
      height
    );


    /* GRID */

    ctx.strokeStyle =
      "rgba(85,150,190,.10)";

    ctx.lineWidth = 1;


    for (
      let y = 15;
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

      {
        color: "#20d9ff",
        values: [
          45, 51, 48, 64,
          72, 67, 80, 74,
          82, 78, 87, 83
        ]
      },

      {
        color: "#a65cff",
        values: [
          72, 65, 69, 55,
          60, 51, 47, 58,
          53, 61, 55, 50
        ]
      },

      {
        color: "#42f5a7",
        values: [
          32, 40, 46, 42,
          51, 57, 53, 62,
          59, 66, 64, 72
        ]
      }

    ];


    datasets.forEach(
      data => {

        ctx.beginPath();

        ctx.strokeStyle =
          data.color;

        ctx.lineWidth = 2;

        data.values.forEach(
          (value, index) => {

            const x =
              6 +
              index *
              (width - 12) /
              (data.values.length - 1);

            const y =
              height -
              12 -
              value *
              (height - 30) /
              100;


            if (index === 0) {

              ctx.moveTo(
                x,
                y
              );

            } else {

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


    /* X LABELS */

    ctx.fillStyle =
      "#526b83";

    ctx.font =
      "8px Inter";


    const labels = [
      "00",
      "04",
      "08",
      "12",
      "16",
      "20",
      "24"
    ];


    labels.forEach(
      (label, index) => {

        const x =
          index *
          (width - 12) /
          (labels.length - 1);

        ctx.fillText(
          label,
          x,
          height - 1
        );
      }
    );
  }


  window.addEventListener(
    "resize",
    draw
  );


  draw();
}


/* =========================================================
   START EVERYTHING
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  () => {

    init3DCity();

    createAnalyticsChart();

  }
);

    
     
  
    

      
  


