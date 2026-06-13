const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter Number: ', (input) => {
    const number = parseInt(input);
    const tensDigit = Math.floor((number / 10) % 10);
    const hundredsDigit = Math.floor((number / 100) % 10);
    const result = (tensDigit + hundredsDigit === 10 && (tensDigit > 7 || hundredsDigit > 7)) ? 'Success' : 'Failure';
    console.log('Result = ' + result);
    rl.close();
});
