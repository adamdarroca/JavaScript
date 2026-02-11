/**
 * JavaScript Arrays
 */

function demonstrate() {
  const fruits = ['apple', 'banana', 'orange'];
  
  console.log(`  - Array: [${fruits}]`);
  console.log(`  - Length: ${fruits.length}`);
  console.log(`  - First item: ${fruits[0]}`);

  // Array Methods
  fruits.push('grape');
  console.log(`  - After push: [${fruits}]`);

  const lastFruit = fruits.pop();
  console.log(`  - After pop: [${fruits}], removed: ${lastFruit}`);

  // Array iteration
  const numbers = [1, 2, 3, 4, 5];
  const squared = numbers.map(n => n * n);
  const evens = numbers.filter(n => n % 2 === 0);
  const sum = numbers.reduce((acc, n) => acc + n, 0);

  console.log(`  - Map (square): [${numbers}] → [${squared}]`);
  console.log(`  - Filter (evens): [${numbers}] → [${evens}]`);
  console.log(`  - Reduce (sum): [${numbers}] → ${sum}`);

  // Spread operator
  const moreFruits = [...fruits, 'mango', 'kiwi'];
  console.log(`  - Spread operator: [${moreFruits}]`);
}

module.exports = {
  demonstrate
};
