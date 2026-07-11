/* ==========================================
   UI CONTROLLER
========================================== */

/**
 * Load a random array based on the selected size.
 */
function loadRandomArray() {

    const sizeInput = document.getElementById("arraySize");

    const size = Number(sizeInput.value);

    const randomArray = generateRandomArray(size);

    setArray(randomArray);

    renderArray();

    resetStats();

    updateStatus("Random Array Generated");

}

/* ==========================================
   LOAD CUSTOM ARRAY
========================================== */

function loadCustomArray() {

    const input = document.getElementById("arrayInput");

    const values = parseCustomArray(input.value);

    if(values.length === 0){

        alert("Please enter a valid array.");

        return;

    }

    setArray(values);

    renderArray();

    resetStats();

    updateStatus("Custom Array Loaded");

}

/* ==========================================
   UPDATE ALGORITHM INFO
========================================== */

function refreshAlgorithmInfo() {

    const algorithm = document.getElementById("algorithm").value;

    setAlgorithm(algorithm);

    updateComplexity(algorithm);

    updateDescription(algorithm);

}

/* ==========================================
   UPDATE SPEED
========================================== */

function updateSpeed() {

    const speed = document.getElementById("speed").value;

    setAnimationSpeed(speed);

}

/* ==========================================
   RESET VISUALIZER
========================================== */

function resetVisualizer() {

    appState.array = [...appState.originalArray];

    renderArray();

    resetStats();

    updateStatus("Visualizer Reset");

}

/* ==========================================
   PREPARE BEFORE START
========================================== */

function prepareExecution() {

    clearBarClasses();

    resetStats();

    startTimer();

}

/* ==========================================
   FINISH EXECUTION
========================================== */

function finishExecution(message = "Completed") {

    stopTimer();

    updateStatus(message);

}