// Application Constants

// Array Configuration
const DEFAULT_ARRAY_SIZE = 20;
const MIN_ARRAY_SIZE = 5;
const MAX_ARRAY_SIZE = 100;

// Array Values
const MIN_VALUE = 10;
const MAX_VALUE = 100;

// Animation
const DEFAULT_SPEED = 300;
const MIN_SPEED = 50;
const MAX_SPEED = 1000;

// Colors (CSS Class Names)
const BAR_CLASS = "bar";
const ACTIVE_CLASS = "active";
const FOUND_CLASS = "found";
const COMPARE_CLASS = "compare";
const SORTED_CLASS = "sorted";
const NOT_FOUND_CLASS = "not-found";

// Algorithms
const ALGORITHMS = {
    LINEAR: "linear",
    BINARY: "binary",
    MERGE: "merge"
};

// Complexity Information
const COMPLEXITY = {
    linear: {
        time: "Best: O(1) | Average: O(n) | Worst: O(n)",
        space: "O(1)"
    },
    binary: {
        time: "Best: O(1) | Average: O(log n) | Worst: O(log n)",
        space: "O(1)"
    },
    merge: {
        time: "Best: O(n log n) | Average: O(n log n) | Worst: O(n log n)",
        space: "O(n)"
    }
};

// Descriptions
const DESCRIPTION = {
    linear:
        "Linear Search checks each element one by one until the target is found or the array ends.",
    binary:
        "Binary Search works only on a sorted array. It repeatedly divides the search space into halves.",
    merge:
        "Merge Sort is a Divide and Conquer algorithm that recursively divides the array and merges the sorted halves."
};