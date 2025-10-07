const rl = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
})

rl.question("Enter a number: ", (num) => {
  const n = parseInt(num);
  if (isNaN(n)) {
    console.log('Please enter a valid number.');
  } else if (n % 2 === 0) {
    console.log(`${n} is an even number.`);
  } else {
    console.log(`${n} is an odd number.`)
  }
  rl.close();
})