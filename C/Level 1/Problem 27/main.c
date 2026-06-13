#include <stdio.h>

int main() {
    int number;
    printf("Enter Number: ");
    scanf("%d", &number);
    
    int digitSum = (number / 100) + ((number / 10) % 10) + (number % 10);
    char result[10];
    
    if (digitSum == 10) {
        sprintf(result, "Success");
    } else {
        sprintf(result, "Failure");
    }
    
    printf("Result = %s\n", result);
    return 0;
}
