const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter First Number: ', (firstInput) => {
    rl.question('Enter Second Number: ', (secondInput) => {
        const firstNumber = parseInt(firstInput);
        const secondNumber = parseInt(secondInput);
        
        const firstSum = Math.floor(firstNumber / 100) + (firstNumber % 10);
        const secondSum = Math.floor(secondNumber / 100) + (secondNumber % 10);
        const selectedNumber = firstSum > secondSum ? firstNumber : secondNumber;
        
        const result = Math.floor(selectedNumber / 100) + Math.floor((selectedNumber / 10) % 10) + (selectedNumber % 10);
        
        console.log('Result = ' + result);
        rl.close();
    });
});
