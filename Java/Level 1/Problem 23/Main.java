import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter Number: ");
        int number = scanner.nextInt();

        int digitSum = (number / 10) + (number % 10);
        int result = number - (digitSum % 2) * 5;

        System.out.println("Result = " + result);
        scanner.close();
    }
}
