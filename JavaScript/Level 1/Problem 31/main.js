const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter Number: ', (input) => {
    let number = parseInt(input);
    let result = Math.floor(number / 100) + Math.floor((number / 10) % 10) + (number % 10);
    
    while (result >= 10) {
        result = Math.floor(result / 10) + (result % 10);
    }
    
    console.log('Result = ' + result);
    rl.close();
});
