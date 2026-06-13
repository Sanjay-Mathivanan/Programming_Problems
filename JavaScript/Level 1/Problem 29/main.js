const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter Number: ', (input) => {
    const number = parseInt(input);
    const digitSum = Math.floor((number / 10) % 10) + Math.floor((number / 100) % 10);
    const result = digitSum > 10 ? 'Success' : 'Failure';
    console.log('Result = ' + result);
    rl.close();
});
