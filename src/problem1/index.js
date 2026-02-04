
const isNonEmptyArray = (arr) => !!arr && Array.isArray(arr) && arr.length > 0;

var sum_to_n_a = function(n) {
    // your code here

    if (!isNonEmptyArray(n)) {
        return 0;
    }

    let sum = 0;
    const len = n.length;
    for (let i = 0; i < len; i++) {
        sum += n[i];
    }
    return sum;
};

var sum_to_n_b = function(n) {
    // your code here

    if (!isNonEmptyArray(n)) {
        return 0;
    }

    const sum = n.reduce((acc, curr) => acc + curr, 0);
    return sum;
};

var sum_to_n_c = function(n) {
    // your code here

    if (!isNonEmptyArray(n)) {
        return 0;
    }
    return n.length === 0 ? 0 : n[0] + sum_to_n_c(n.slice(1));
};

const sumFunc = (n, func) => func(n);

const sampleArray = [1, 2, 3, 4, 5];
const expectedResult = 15;

console.log(sumFunc(sampleArray, sum_to_n_a) === expectedResult);
console.log(sumFunc(sampleArray, sum_to_n_b) === expectedResult);
console.log(sumFunc(sampleArray, sum_to_n_c) === expectedResult);