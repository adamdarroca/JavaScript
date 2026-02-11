/**
 * JavaScript Objects
 */

function demonstrate() {
  // Object literal
  const person = {
    name: 'Alice',
    age: 30,
    city: 'New York',
    greet: function() {
      return `Hi, I'm ${this.name}!`;
    }
  };

  console.log(`  - Object: ${JSON.stringify(person, null, 2).split('\n').join('\n    ')}`);
  console.log(`  - Access property: person.name = ${person.name}`);
  console.log(`  - Method call: ${person.greet()}`);

  // Destructuring
  const { name, age } = person;
  console.log(`  - Destructuring: name = ${name}, age = ${age}`);

  // Object methods
  const keys = Object.keys(person);
  const values = Object.values(person).filter(v => typeof v !== 'function');
  
  console.log(`  - Object.keys: [${keys}]`);
  console.log(`  - Object.values: [${values}]`);

  // Spread with objects
  const employee = {
    ...person,
    company: 'Tech Corp',
    position: 'Developer'
  };

  console.log(`  - Spread operator: added company and position`);
}

module.exports = {
  demonstrate
};
