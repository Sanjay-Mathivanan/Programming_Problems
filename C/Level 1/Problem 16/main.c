#include <stdio.h>

int main() {
    int number;
    printf("Enter Number: ");
    scanf("%d", &number);
    
    int result = (((number / 1000) * 10) + ((number / 100) % 10)) * 100 + (number % 100);
    
    printf("Result = %d\n", result);
    return 0;
}
