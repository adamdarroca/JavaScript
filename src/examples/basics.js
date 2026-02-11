/**
 * JavaScript Basics - Variables and Data Types
 */

function demonstrate() {
  // Variables
  let name = 'JavaScript';
  const year = 2024;
  var legacy = 'old style'; // var is older, prefer let/const

  console.log(`  - Variable (let): ${name}`);
  console.log(`  - Constant (const): ${year}`);
  console.log(`  - Var (legacy): ${legacy}`);

  // Data Types
  const string = 'Hello';
  const number = 42;
  const boolean = true;
  const nullValue = null;
  const undefinedValue = undefined;
  const symbol = Symbol('unique');

  console.log(`  - String: "${string}" (type: ${typeof string})`);
  console.log(`  - Number: ${number} (type: ${typeof number})`);
  console.log(`  - Boolean: ${boolean} (type: ${typeof boolean})`);
  console.log(`  - Null: ${nullValue} (type: ${typeof nullValue})`);
  console.log(`  - Undefined: ${undefinedValue} (type: ${typeof undefinedValue})`);
  console.log(`  - Symbol: ${symbol.toString()} (type: ${typeof symbol})`);
}

module.exports = {
  demonstrate
};
