#include <stdio.h>

int main() {
    int number;
    printf("Enter Number: ");
    scanf("%d", &number);
    
    int tenDigit = (number / 10) % 10;
    int result = number - ((tenDigit % 2 == 1) ? 5 : 0);
    
    printf("Result = %d\n", result);
    return 0;
}
