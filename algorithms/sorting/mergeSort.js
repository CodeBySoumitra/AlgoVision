/* ==========================================
   MERGE SORT
========================================== */

async function mergeSort() {

    updateStatus("Merge Sort Running...");

    updateComplexity(ALGORITHMS.MERGE);

    updateDescription(ALGORITHMS.MERGE);

    clearBarClasses();

    await mergeSortRecursive(appState.array, 0, appState.array.length - 1);

    renderArray();

    await markAllSorted();

    finishExecution("Merge Sort Completed");

}


/* ==========================================
   RECURSIVE FUNCTION
========================================== */

async function mergeSortRecursive(arr, left, right){

    if(left >= right){

        return;

    }

    const mid = Math.floor((left + right) / 2);

    await mergeSortRecursive(arr, left, mid);

    await mergeSortRecursive(arr, mid + 1, right);

    await merge(arr, left, mid, right);

}


/* ==========================================
   MERGE
========================================== */

async function merge(arr, left, mid, right){

    const leftArray = arr.slice(left, mid + 1);

    const rightArray = arr.slice(mid + 1, right + 1);

    let i = 0;

    let j = 0;

    let k = left;

    while(i < leftArray.length && j < rightArray.length){

        markCompare(k, k);

        increaseComparison();

        updateComparisons();

        await animate();

        if(leftArray[i] <= rightArray[j]){

            arr[k] = leftArray[i];

            i++;

        }

        else{

            arr[k] = rightArray[j];

            j++;

        }

        updateBar(k, arr[k]);

        removeCompare(k, k);

        k++;

    }

    while(i < leftArray.length){

        arr[k] = leftArray[i];

        updateBar(k, arr[k]);

        i++;

        k++;

        await animate();

    }

    while(j < rightArray.length){

        arr[k] = rightArray[j];

        updateBar(k, arr[k]);

        j++;

        k++;

        await animate();

    }

}