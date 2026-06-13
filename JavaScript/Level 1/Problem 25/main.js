const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter Number: ', (input) => {
    const number = parseInt(input);
    const result = number - ((Math.floor((number / 10) % 10) === Math.floor((number / 100) % 10)) ? 5 : 0);
    console.log('Result = ' + result);
    rl.close();
});
