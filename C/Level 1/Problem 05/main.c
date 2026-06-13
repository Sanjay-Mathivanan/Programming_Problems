#include <stdio.h>

int main() {
    int number;
    printf("Enter Number: ");
    scanf("%d", &number);
    
    int result = number % 8;
    
    printf("Result = %d\n", result);
    return 0;
}
