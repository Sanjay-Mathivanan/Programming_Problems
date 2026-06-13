const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter Number: ', (input) => {
    const number = parseInt(input);
    const result = (Math.floor(number / 1000) * 10 + Math.floor((number / 100) % 10)) * 100 + (number % 100);
    console.log('Result = ' + result);
    rl.close();
});
