const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter Number: ', (input) => {
    const number = parseInt(input);
    const tenDigit = Math.floor((number / 10) % 10);
    const result = number - ((tenDigit % 2 === 1) ? 5 : 0);
    console.log('Result = ' + result);
    rl.close();
});
