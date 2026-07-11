/* ==========================================
   DOM ELEMENTS
========================================== */

const algorithmSelect = document.getElementById("algorithm");

const arraySizeInput = document.getElementById("arraySize");

const arrayInput = document.getElementById("arrayInput");

const searchInput = document.getElementById("searchValue");

const speedInput = document.getElementById("speed");

const generateBtn = document.getElementById("generateBtn");

const startBtn = document.getElementById("startBtn");

const pauseBtn = document.getElementById("pauseBtn");

const resetBtn = document.getElementById("resetBtn");


/* ==========================================
   GENERATE BUTTON
========================================== */

generateBtn.addEventListener("click", () => {

    if(arrayInput.value.trim() !== ""){

        loadCustomArray();

    }else{

        loadRandomArray();

    }

});


/* ==========================================
   SPEED
========================================== */

speedInput.addEventListener("input", () => {

    updateSpeed();

});


/* ==========================================
   ALGORITHM
========================================== */

algorithmSelect.addEventListener("change", () => {

    refreshAlgorithmInfo();

});


/* ==========================================
   RESET
========================================== */

resetBtn.addEventListener("click", () => {

    resetVisualizer();

});


/* ==========================================
   PAUSE / RESUME
========================================== */

pauseBtn.addEventListener("click", () => {

    togglePause();

    pauseBtn.textContent = appState.isPaused
        ? "Resume"
        : "Pause";

});


/* ==========================================
   START
========================================== */

startBtn.addEventListener("click", async () => {

    if(appState.isRunning){

        return;

    }

    prepareExecution();

    startExecution();

    const algorithm = appState.currentAlgorithm;

    switch(algorithm){

        case ALGORITHMS.LINEAR:

            setSearchValue(searchInput.value);

            await linearSearch();

            break;

        case ALGORITHMS.BINARY:

            setSearchValue(searchInput.value);

            await binarySearch();

            break;

        case ALGORITHMS.MERGE:

            await mergeSort();

            break;

    }

    stopExecution();

    finishExecution();

});


/* ==========================================
   PAGE LOAD
========================================== */

window.addEventListener("DOMContentLoaded", () => {

    loadRandomArray();

    refreshAlgorithmInfo();

    updateSpeed();

});