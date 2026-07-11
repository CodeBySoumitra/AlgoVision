/* ==========================================
   BINARY SEARCH
========================================== */

async function binarySearch() {

    const target = appState.searchValue;

    if (target === null || isNaN(target)) {

        alert("Please enter a search value.");

        return;

    }

    updateStatus("Sorting Array...");

    appState.array.sort((a, b) => a - b);

    renderArray();

    await animate();

    updateStatus("Binary Search Running...");

    updateComplexity(ALGORITHMS.BINARY);

    updateDescription(ALGORITHMS.BINARY);

    clearBarClasses();

    let low = 0;
    let high = appState.array.length - 1;

    while (low <= high) {

        const mid = Math.floor((low + high) / 2);

        clearBarClasses();

        markCompare(low, high);

        markActive(mid);

        increaseComparison();

        updateComparisons();

        await animate();

        if (appState.array[mid] === target) {

            clearBarClasses();

            markFound(mid);

            finishExecution(`Element Found at Index ${mid}`);

            return;

        }

        if (appState.array[mid] < target) {

            low = mid + 1;

        }

        else {

            high = mid - 1;

        }

    }

    clearBarClasses();

    getBars().forEach(bar => {

        bar.classList.add(NOT_FOUND_CLASS);

    });

    finishExecution("Element Not Found");

}