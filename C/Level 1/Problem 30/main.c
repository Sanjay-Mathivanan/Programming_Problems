#include <stdio.h>

int main() {
    int number;
    printf("Enter Number: ");
    scanf("%d", &number);
    
    int tensDigit = (number / 10) % 10;
    int hundredsDigit = (number / 100) % 10;
    char result[10];
    
    if (tensDigit + hundredsDigit == 10 && (tensDigit > 7 || hundredsDigit > 7)) {
        sprintf(result, "Success");
    } else {
        sprintf(result, "Failure");
    }
    
    printf("Result = %s\n", result);
    return 0;
}
