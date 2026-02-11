/**
 * JavaScript Functions
 */

function demonstrate() {
  // Function Declaration
  function greet(name) {
    return `Hello, ${name}!`;
  }

  // Arrow Function
  const greetArrow = (name) => `Hello, ${name}!`;

  // Function Expression
  const multiply = function(a, b) {
    return a * b;
  };

  // Higher-Order Function
  const numbers = [1, 2, 3, 4, 5];
  const doubled = numbers.map(n => n * 2);

  console.log(`  - Function declaration: ${greet('World')}`);
  console.log(`  - Arrow function: ${greetArrow('JavaScript')}`);
  console.log(`  - Function expression: ${multiply(6, 7)} = 6 × 7`);
  console.log(`  - Higher-order function (map): [${numbers}] → [${doubled}]`);

  // Default Parameters
  function power(base, exponent = 2) {
    return Math.pow(base, exponent);
  }

  console.log(`  - Default params: power(5) = ${power(5)}, power(5, 3) = ${power(5, 3)}`);
}

module.exports = {
  demonstrate
};
