#include <stdio.h>

int main() {
    int firstNumber, secondNumber;
    printf("Enter First Number: ");
    scanf("%d", &firstNumber);
    printf("Enter Second Number: ");
    scanf("%d", &secondNumber);
    
    int firstTens = (firstNumber / 10) % 10;
    int secondTens = (secondNumber / 10) % 10;
    int selectedNumber;
    
    if (firstTens > secondTens) {
        selectedNumber = firstNumber;
    } else {
        selectedNumber = secondNumber;
    }
    
    int diff = (selectedNumber % 10) - ((selectedNumber / 100) % 10);
    int result = (diff < 0) ? -diff : diff;
    
    printf("Result = %d\n", result);
    return 0;
}
