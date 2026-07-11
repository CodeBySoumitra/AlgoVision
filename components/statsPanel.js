/* ==========================================
   STATS PANEL
========================================== */

const statusElement = document.getElementById("status");

const comparisonElement = document.getElementById("comparisons");

const executionTimeElement = document.getElementById("executionTime");

const timeComplexityElement = document.getElementById("timeComplexity");

const spaceComplexityElement = document.getElementById("spaceComplexity");

const descriptionElement = document.getElementById("description");


/* ==========================================
   STATUS
========================================== */

function updateStatus(message){

    statusElement.textContent = message;

}


/* ==========================================
   COMPARISONS
========================================== */

function updateComparisons(){

    comparisonElement.textContent = appState.comparisons;

}


/* ==========================================
   EXECUTION TIME
========================================== */

function updateExecutionTime(time){

    executionTimeElement.textContent =
        `${time.toFixed(2)} ms`;

}


/* ==========================================
   COMPLEXITY
========================================== */

function updateComplexity(algorithm){

    if(!COMPLEXITY[algorithm]) return;

    timeComplexityElement.textContent =
        "Time Complexity : " +
        COMPLEXITY[algorithm].time;

    spaceComplexityElement.textContent =
        "Space Complexity : " +
        COMPLEXITY[algorithm].space;

}


/* ==========================================
   DESCRIPTION
========================================== */

function updateDescription(algorithm){

    if(!DESCRIPTION[algorithm]) return;

    descriptionElement.textContent =
        DESCRIPTION[algorithm];

}


/* ==========================================
   RESET PANEL
========================================== */

function resetStats(){

    updateStatus("Ready");

    appState.comparisons = 0;

    updateComparisons();

    updateExecutionTime(0);

}


/* ==========================================
   START TIMER
========================================== */

let startTime = 0;

function startTimer(){

    startTime = performance.now();

}


/* ==========================================
   STOP TIMER
========================================== */

function stopTimer(){

    const endTime = performance.now();

    appState.executionTime = endTime - startTime;

    updateExecutionTime(appState.executionTime);

}