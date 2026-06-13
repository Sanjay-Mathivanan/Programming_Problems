#include <stdio.h>

int main() {
    int number;
    printf("Enter Number: ");
    scanf("%d", &number);
    
    int result = (number % 10) * 10 + (number / 10);
    
    printf("Result = %d\n", result);
    return 0;
}
