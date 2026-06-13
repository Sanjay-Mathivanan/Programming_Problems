#include <stdio.h>

int main() {
    int number;
    printf("Enter Number: ");
    scanf("%d", &number);
    
    int digitSum = (number / 10) + (number % 10);
    int result = number - ((digitSum % 2 == 1) ? 5 : 0);
    
    printf("Result = %d\n", result);
    return 0;
}
