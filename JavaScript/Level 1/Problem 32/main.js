const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter First Number: ', (firstInput) => {
    rl.question('Enter Second Number: ', (secondInput) => {
        const firstNumber = parseInt(firstInput);
        const secondNumber = parseInt(secondInput);
        
        const sum = firstNumber + secondNumber;
        let result;
        
        if (sum < 100) {
            result = sum;
        } else {
            result = firstNumber > secondNumber ? (firstNumber - secondNumber) : (secondNumber - firstNumber);
        }
        
        console.log('Result = ' + result);
        rl.close();
    });
});
