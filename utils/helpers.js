// sleep function

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// random number

function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// generate random array

function generateRandomArray(size) {
    const arr = [];
    for (let i = 0; i < size; i++) {
        arr.push(getRandomNumber(MIN_VALUE, MAX_VALUE));
    }
    return arr;
}

// custom array input

function parseCustomArray(input) {
    if (!input.trim()) return [];
    return input
        .split(",")
        .map(item => Number(item.trim()))
        .filter(num => !isNaN(num));
}

// check sorted

function isSorted(arr) {
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < arr[i - 1]) {
            return false;
        }
    }
    return true;
}

// swap

function swap(arr, i, j) {
    [arr[i], arr[j]] = [arr[j], arr[i]];
}

// clone array

function cloneArray(arr) {
    return [...arr];
}

// random colors

function randomColor(){
    const colors = [
        "#3b82f6",
        "#22c55e",
        "#f59e0b",
        "#ef4444",
        "#8b5cf6"
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}