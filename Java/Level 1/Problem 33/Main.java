import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter First Number: ");
        int firstNumber = scanner.nextInt();
        System.out.print("Enter Second Number: ");
        int secondNumber = scanner.nextInt();

        int biggerNumber;

        if (firstNumber > secondNumber) {
            biggerNumber = firstNumber;
        } else {
            biggerNumber = secondNumber;
        }

        int result = (biggerNumber / 10) + (biggerNumber % 10);

        System.out.println("Result = " + result);
        scanner.close();
    }
}
