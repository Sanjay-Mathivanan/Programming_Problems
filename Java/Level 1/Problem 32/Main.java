import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter First Number: ");
        int firstNumber = scanner.nextInt();
        System.out.print("Enter Second Number: ");
        int secondNumber = scanner.nextInt();

        int sum = firstNumber + secondNumber;
        int result;

        if (sum < 100) {
            result = sum;
        } else {
            result = Math.abs(firstNumber - secondNumber);
        }

        System.out.println("Result = " + result);
        scanner.close();
    }
}
