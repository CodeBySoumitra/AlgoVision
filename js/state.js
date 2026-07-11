/* ==========================================
   APPLICATION STATE
========================================== */

const appState = {

    /* ==========================
       ARRAY
    ========================== */

    array: [],

    originalArray: [],

    /* ==========================
       ALGORITHM
    ========================== */

    currentAlgorithm: ALGORITHMS.LINEAR,

    /* ==========================
       SPEED
    ========================== */

    animationSpeed: DEFAULT_SPEED,

    /* ==========================
       EXECUTION
    ========================== */

    isRunning: false,

    isPaused: false,

    /* ==========================
       STATISTICS
    ========================== */

    comparisons: 0,

    executionTime: 0,

    /* ==========================
       SEARCH
    ========================== */

    searchValue: null

};


/* ==========================================
   RESET STATE
========================================== */

function resetState() {

    appState.comparisons = 0;

    appState.executionTime = 0;

    appState.isPaused = false;

    appState.isRunning = false;

}


/* ==========================================
   UPDATE ARRAY
========================================== */

function setArray(arr) {

    appState.array = [...arr];

    appState.originalArray = [...arr];

}


/* ==========================================
   GET ARRAY
========================================== */

function getArray() {

    return appState.array;

}


/* ==========================================
   SET SEARCH VALUE
========================================== */

function setSearchValue(value) {

    appState.searchValue = Number(value);

}


/* ==========================================
   INCREASE COMPARISON
========================================== */

function increaseComparison() {

    appState.comparisons++;

}


/* ==========================================
   SET SPEED
========================================== */

function setAnimationSpeed(speed) {

    appState.animationSpeed = Number(speed);

}


/* ==========================================
   SET ALGORITHM
========================================== */

function setAlgorithm(algo) {

    appState.currentAlgorithm = algo;

}


/* ==========================================
   START EXECUTION
========================================== */

function startExecution() {

    appState.isRunning = true;

}


/* ==========================================
   STOP EXECUTION
========================================== */

function stopExecution() {

    appState.isRunning = false;

}


/* ==========================================
   TOGGLE PAUSE
========================================== */

function togglePause() {

    appState.isPaused = !appState.isPaused;

}