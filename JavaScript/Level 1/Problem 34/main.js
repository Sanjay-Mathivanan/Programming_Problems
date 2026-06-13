const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter First Number: ', (firstInput) => {
    rl.question('Enter Second Number: ', (secondInput) => {
        const firstNumber = parseInt(firstInput);
        const secondNumber = parseInt(secondInput);
        
        const firstTens = Math.floor((firstNumber / 10) % 10);
        const secondTens = Math.floor((secondNumber / 10) % 10);
        const selectedNumber = firstTens > secondTens ? firstNumber : secondNumber;
        
        const diff = (selectedNumber % 10) - Math.floor((selectedNumber / 100) % 10);
        const result = diff < 0 ? -diff : diff;
        
        console.log('Result = ' + result);
        rl.close();
    });
});
