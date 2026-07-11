/* ==========================================
   ARRAY VISUALIZER
========================================== */

const arrayContainer = document.getElementById("arrayContainer");


/* ==========================================
   RENDER ARRAY
========================================== */

function renderArray() {

    arrayContainer.innerHTML = "";

    appState.array.forEach((value, index) => {

        const bar = document.createElement("div");

        bar.className = BAR_CLASS;

        bar.dataset.index = index;

        bar.style.height = `${value * 3}px`;

        bar.textContent = value;

        arrayContainer.appendChild(bar);

    });

}


/* ==========================================
   UPDATE BAR HEIGHT
========================================== */

function updateBar(index, value) {

    const bars = getBars();

    if (!bars[index]) return;

    bars[index].style.height = `${value * 3}px`;

    bars[index].textContent = value;

}


/* ==========================================
   SWAP BAR HEIGHTS
========================================== */

function swapBars(i, j) {

    const bars = getBars();

    if (!bars[i] || !bars[j]) return;

    const tempHeight = bars[i].style.height;
    const tempText = bars[i].textContent;

    bars[i].style.height = bars[j].style.height;
    bars[i].textContent = bars[j].textContent;

    bars[j].style.height = tempHeight;
    bars[j].textContent = tempText;

}


/* ==========================================
   REFRESH COMPLETE ARRAY
========================================== */

function refreshArray() {

    renderArray();

}


/* ==========================================
   CLEAR VISUALIZER
========================================== */

function clearVisualizer() {

    arrayContainer.innerHTML = "";

}


/* ==========================================
   RESET BAR COLORS
========================================== */

function resetBarColors() {

    clearBarClasses();

}


/* ==========================================
   MARK ALL SORTED
========================================== */

async function markAllSorted() {

    const bars = getBars();

    for(let i=0;i<bars.length;i++){

        bars[i].classList.add(SORTED_CLASS);

        await sleep(40);

    }

}