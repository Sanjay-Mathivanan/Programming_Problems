#include <stdio.h>

int main() {
    int firstNumber, secondNumber;
    printf("Enter First Number: ");
    scanf("%d", &firstNumber);
    printf("Enter Second Number: ");
    scanf("%d", &secondNumber);
    
    int sum = firstNumber + secondNumber;
    int result;
    
    if (sum < 100) {
        result = sum;
    } else {
        result = (firstNumber > secondNumber) ? (firstNumber - secondNumber) : (secondNumber - firstNumber);
    }
    
    printf("Result = %d\n", result);
    return 0;
}
