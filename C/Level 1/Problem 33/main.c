#include <stdio.h>

int main() {
    int firstNumber, secondNumber;
    printf("Enter First Number: ");
    scanf("%d", &firstNumber);
    printf("Enter Second Number: ");
    scanf("%d", &secondNumber);
    
    int biggerNumber;
    
    if (firstNumber > secondNumber) {
        biggerNumber = firstNumber;
    } else {
        biggerNumber = secondNumber;
    }
    
    int result = (biggerNumber / 10) + (biggerNumber % 10);
    
    printf("Result = %d\n", result);
    return 0;
}
