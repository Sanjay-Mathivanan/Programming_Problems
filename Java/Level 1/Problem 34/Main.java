import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter First Number: ");
        int firstNumber = scanner.nextInt();
        System.out.print("Enter Second Number: ");
        int secondNumber = scanner.nextInt();

        int firstTens = (firstNumber / 10) % 10;
        int secondTens = (secondNumber / 10) % 10;
        int selectedNumber;

        if (firstTens > secondTens) {
            selectedNumber = firstNumber;
        } else {
            selectedNumber = secondNumber;
        }

        int result = Math.abs((selectedNumber % 10) - (selectedNumber / 100));

        System.out.println("Result = " + result);
        scanner.close();
    }
}
