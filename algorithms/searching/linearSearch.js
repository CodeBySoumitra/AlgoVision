/* ==========================================
   LINEAR SEARCH
========================================== */

async function linearSearch() {

    const target = appState.searchValue;

    if (target === null || isNaN(target)) {

        alert("Please enter a search value.");

        return;

    }

    updateStatus("Linear Search Running...");

    updateComplexity(ALGORITHMS.LINEAR);

    updateDescription(ALGORITHMS.LINEAR);

    clearBarClasses();

    const arr = appState.array;

    for (let i = 0; i < arr.length; i++) {

        markActive(i);

        increaseComparison();

        updateComparisons();

        await animate();

        if (arr[i] === target) {

            removeHighlight(i, ACTIVE_CLASS);

            markFound(i);

            finishExecution(`Element Found at Index ${i}`);

            return;

        }

        removeHighlight(i, ACTIVE_CLASS);

    }

    updateStatus("Element Not Found");

    const bars = getBars();

    bars.forEach(bar => {

        bar.classList.add(NOT_FOUND_CLASS);

    });

    finishExecution("Search Completed");

}