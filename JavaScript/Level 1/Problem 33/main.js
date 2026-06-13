const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter First Number: ', (firstInput) => {
    rl.question('Enter Second Number: ', (secondInput) => {
        const firstNumber = parseInt(firstInput);
        const secondNumber = parseInt(secondInput);
        
        const biggerNumber = firstNumber > secondNumber ? firstNumber : secondNumber;
        const result = Math.floor(biggerNumber / 10) + (biggerNumber % 10);
        
        console.log('Result = ' + result);
        rl.close();
    });
});
