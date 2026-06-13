const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter Number: ', (input) => {
    const number = parseInt(input);
    const digitSum = Math.floor(number / 10) + (number % 10);
    const result = number - ((digitSum % 2 === 1) ? 5 : 0);
    console.log('Result = ' + result);
    rl.close();
});
