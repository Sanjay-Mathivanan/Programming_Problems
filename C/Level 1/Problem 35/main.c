#include <stdio.h>

int main() {
    int firstNumber, secondNumber;
    printf("Enter First Number: ");
    scanf("%d", &firstNumber);
    printf("Enter Second Number: ");
    scanf("%d", &secondNumber);
    
    int firstSum = (firstNumber / 100) + (firstNumber % 10);
    int secondSum = (secondNumber / 100) + (secondNumber % 10);
    int selectedNumber;
    
    if (firstSum > secondSum) {
        selectedNumber = firstNumber;
    } else {
        selectedNumber = secondNumber;
    }
    
    int result = (selectedNumber / 100) + ((selectedNumber / 10) % 10) + (selectedNumber % 10);
    
    printf("Result = %d\n", result);
    return 0;
}
