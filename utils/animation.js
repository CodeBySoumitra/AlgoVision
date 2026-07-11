/* ANIMATION UTILITIES */

/* Pause execution while the application is paused. */
async function waitWhilePaused() {
    while (appState.isPaused) {
        await sleep(100);
    }
}

/*Delay animation based on current speed.*/
async function animate() {
    await waitWhilePaused();
    await sleep(appState.animationSpeed);
}

/* BAR UTILITIES */

/* Get all bars. */
function getBars() {
    return document.querySelectorAll(".bar");
}

/* Remove all color classes. */
function clearBarClasses() {
    const bars = getBars();
    bars.forEach(bar => {
        bar.classList.remove(
            ACTIVE_CLASS,
            FOUND_CLASS,
            COMPARE_CLASS,
            SORTED_CLASS,
            NOT_FOUND_CLASS
        );
    });
}

/* Highlight a bar. */
function highlightBar(index, className) {
    const bars = getBars();
    if (bars[index]) {
        bars[index].classList.add(className);
    }
}

/* Remove highlight. */
function removeHighlight(index, className) {
    const bars = getBars();
    if (bars[index]) {
        bars[index].classList.remove(className);
    }
}

/* Mark a bar as sorted. */
function markSorted(index) {
    const bars = getBars();
    if (bars[index]) {
        bars[index].classList.add(SORTED_CLASS);
    }
}

/* Mark a found element. */
function markFound(index) {
    const bars = getBars();
    if (bars[index]) {
        bars[index].classList.add(FOUND_CLASS);
    }
}

/* Mark an active element. */
function markActive(index) {
    const bars = getBars();
    if (bars[index]) {
        bars[index].classList.add(ACTIVE_CLASS);
    }
}

/* Compare two bars. */
function markCompare(index1, index2) {
    const bars = getBars();
    if (bars[index1]) {
        bars[index1].classList.add(COMPARE_CLASS);
    }
    if (bars[index2]) {
        bars[index2].classList.add(COMPARE_CLASS);
    }
}

/* Remove compare color */
function removeCompare(index1, index2) {
    const bars = getBars();
    if (bars[index1]) {
        bars[index1].classList.remove(COMPARE_CLASS);
    }
    if (bars[index2]) {
        bars[index2].classList.remove(COMPARE_CLASS);
    }
}