#include <stdio.h>

int main() {
    int number;
    printf("Enter Number: ");
    scanf("%d", &number);
    
    int result = number - ((number % 2 == 1) ? 5 : 0);
    
    printf("Result = %d\n", result);
    return 0;
}
