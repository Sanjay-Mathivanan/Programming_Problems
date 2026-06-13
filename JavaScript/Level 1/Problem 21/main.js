const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter Number: ', (input) => {
    const number = parseInt(input);
    const result = number - ((number % 2 === 1) ? 5 : 0);
    console.log('Result = ' + result);
    rl.close();
});
