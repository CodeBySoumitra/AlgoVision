/* ==========================================
   ALGOVISION APPLICATION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("🚀 AlgoVision Started");

    // Load initial array
    loadRandomArray();

    // Load algorithm information
    refreshAlgorithmInfo();

});


/* ==========================================
   APPLICATION START
========================================== */

function initializeApp() {

    resetState();

    loadRandomArray();

    refreshAlgorithmInfo();

}


/* ==========================================
   APPLICATION RESET
========================================== */

function resetApplication() {

    resetState();

    resetVisualizer();

}


/* ==========================================
   CHANGE ALGORITHM
========================================== */

function changeAlgorithm() {

    const algorithm = document.getElementById("algorithm").value;

    setAlgorithm(algorithm);

    refreshAlgorithmInfo();

}


/* ==========================================
   START VISUALIZATION
========================================== */

async function startVisualization() {

    if(appState.isRunning){

        return;

    }

    prepareExecution();

    startExecution();

    try{

        switch(appState.currentAlgorithm){

            case ALGORITHMS.LINEAR:

                await linearSearch();

                break;

            case ALGORITHMS.BINARY:

                await binarySearch();

                break;

            case ALGORITHMS.MERGE:

                await mergeSort();

                break;

            default:

                updateStatus("Unknown Algorithm");

        }

    }

    catch(error){

        console.error(error);

        updateStatus("Something went wrong");

    }

    stopExecution();

}


/* ==========================================
   EXPORT (Future)
========================================== */

window.AlgoVision = {

    initializeApp,

    startVisualization,

    resetApplication

};