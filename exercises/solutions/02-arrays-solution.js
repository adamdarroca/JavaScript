/**
 * Solution: Exercise 2 - Array Operations
 */

const numbers = [10, 20, 30, 40, 50];

function doubleNumbers(arr) {
  return arr.map(n => n * 2);
}

function filterLarge(arr) {
  return arr.filter(n => n >= 25);
}

function sumAll(arr) {
  return arr.reduce((sum, n) => sum + n, 0);
}

console.log('Original:', numbers);
console.log('Doubled:', doubleNumbers(numbers));
console.log('Filtered (>=25):', filterLarge(numbers));
console.log('Sum:', sumAll(numbers));

/*
 * Output:
 * Original: [10, 20, 30, 40, 50]
 * Doubled: [20, 40, 60, 80, 100]
 * Filtered (>=25): [30, 40, 50]
 * Sum: 150
 */
